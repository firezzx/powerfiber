/**
 * Migración desde los tres WordPress/WooCommerce actuales.
 *
 * Lee la API pública de productos de cada sitio, une los productos por código de modelo y los carga en Payload:
 * un solo producto por modelo, con la disponibilidad por país y las diferencias marcadas para revisión.
 * También carga marcas, categorías (sin duplicados), datos de cada país, distribuidores y un usuario administrador.
 *
 * Se puede correr varias veces: actualiza lo que ya existe.
 *
 *   pnpm seed
 *
 * Variables opcionales:
 *   SUBIR_IMAGENES=1       copia las imágenes al almacenamiento propio. Por defecto NO se copian: se guardan los links
 *                          a las imágenes del WordPress actual (rápido, pero dependen de que el WordPress siga en línea)
 *   IMAGENES_POR_PRODUCTO  con SUBIR_IMAGENES, cuántas copiar por producto (por defecto 3; "todas")
 *   CACHE_WOO              carpeta con ar.json, pe.json y ec.json ya descargados (para no volver a pedirlos)
 *   ADMIN_EMAIL / ADMIN_PASSWORD  usuario administrador a crear si no hay ninguno
 *   SOLO_SI_VACIO=1        no hace nada si ya hay productos (lo usa el deploy en Vercel para la carga inicial)
 *
 * En producción, si no se definen ADMIN_EMAIL y ADMIN_PASSWORD, no se crea ningún usuario: el panel pide crear
 * el primero la primera vez que se entra a /admin.
 */
import config from '@payload-config'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { getPayload, type Payload } from 'payload'
import { slugify } from '../src/fields/slug'
import { asegurarBucket, configSupabase } from '../src/lib/almacenamiento-supabase'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '../src/lib/paises'

const SITIOS: Record<CodigoPais, string> = {
  ar: 'https://www.power-fiber.net',
  pe: 'https://pe.power-fiber.net',
  ec: 'https://ec.power-fiber.net',
}

const RAIZ = process.cwd()
const CTX = { sinRevalidar: true }

/* ---------- Normalización del catálogo ---------- */

const MARCAS = [
  { nombre: 'POWERFIBER', bajada: 'Fibra óptica', orden: 1 },
  { nombre: 'POWERLAN', bajada: 'Cableado estructurado', orden: 2 },
  { nombre: 'POWERCAM', bajada: 'Cámaras HD', orden: 3 },
]

/** Categorías duplicadas o mal usadas en los sitios actuales. */
const UNIFICAR_CATEGORIA: Record<string, string> = { HERRAMIENTA: 'HERRAMIENTAS', CAJAS: 'CAJAS NAP' }
const CATEGORIA_NO_ES_CATEGORIA = 'NUEVO'

/** Nombres para mostrar. Lo que no está acá queda como viene. */
const NOMBRE_CATEGORIA: Record<string, string> = {
  ADSS: 'ADSS',
  DROP: 'Drop',
  BLINDADO: 'Blindado',
  'CAJAS NAP': 'Cajas NAP',
  BOTELLAS: 'Botellas de empalme',
  ODF: 'ODF',
  SPLITTERS: 'Splitters',
  PATCHCORDS: 'Patchcords',
  CONECTORES: 'Conectores',
  ADAPTADORES: 'Adaptadores',
  ROSETAS: 'Rosetas',
  'ACCESORIOS DE FUSION': 'Accesorios de fusión',
  HERRAJES: 'Herrajes',
  HERRAMIENTAS: 'Herramientas',
  'MEDIA CONVERTER': 'Media converter',
  ACCESORIOS: 'Accesorios',
  RACKS: 'Racks',
  'ACCESORIOS DE RACKS': 'Accesorios de racks',
  'CABLE CAT5E': 'Cable CAT5e',
  'CABLE CAT6': 'Cable CAT6',
  'DOMOS HD': 'Domos HD',
  'BULLET HD': 'Bullet HD',
  'EASY HD': 'Easy HD',
}

/* ---------- Tipos de la API de WooCommerce ---------- */

type WooProducto = {
  id: number
  name: string
  slug: string
  short_description: string
  description: string
  images: { src: string; alt: string; name: string; thumbnail?: string; srcset?: string }[]
  categories: { name: string }[]
  tags: { name: string }[]
}

type Spec = { nombre: string; valor: string }

type Ficha = {
  pais: CodigoPais
  modelo: string
  nombre: string
  slug: string
  descripcion: string
  specs: Spec[]
  datasheetUrl?: string
  imagenes: { src: string; alt: string; miniatura?: string; srcset?: string }[]
  categorias: string[]
  marca?: string
  nuevo: boolean
}

/* ---------- Lectura ---------- */

async function leerCatalogo(pais: CodigoPais): Promise<WooProducto[]> {
  const cache = process.env.CACHE_WOO
  if (cache) {
    const archivo = path.join(cache, `${pais}.json`)
    if (fs.existsSync(archivo)) return JSON.parse(fs.readFileSync(archivo, 'utf8'))
  }
  const todos: WooProducto[] = []
  for (let pagina = 1; pagina < 20; pagina++) {
    const res = await fetch(`${SITIOS[pais]}/wp-json/wc/store/v1/products?per_page=100&page=${pagina}`)
    if (!res.ok) throw new Error(`${SITIOS[pais]}: HTTP ${res.status}`)
    const lote = (await res.json()) as WooProducto[]
    todos.push(...lote)
    if (lote.length < 100) break
  }
  return todos
}

const ENTIDADES: Record<string, string> = { '&amp;': '&', '&quot;': '"', '&#039;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '&#8211;': '–', '&#8220;': '“', '&#8221;': '”', '&#215;': '×' }
const decodificar = (s: string) =>
  s.replace(/&[#a-z0-9]+;/gi, (e) => ENTIDADES[e] ?? (e.startsWith('&#') ? String.fromCodePoint(parseInt(e.slice(2), 10)) : e))
const texto = (html: string) => decodificar(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

function parsearSpecs(html: string): Spec[] {
  const specs: Spec[] = []
  for (const [, fila] of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const celdas = [...fila.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => texto(m[1]))
    for (let i = 0; i + 1 < celdas.length; i += 2) {
      const [nombre, valor] = [celdas[i], celdas[i + 1]]
      if (!nombre || !valor || /^INFORMACI[OÓ]N T[EÉ]CNICA$/i.test(nombre)) continue
      specs.push({ nombre, valor })
    }
  }
  return specs
}

function aFicha(pais: CodigoPais, p: WooProducto): Ficha | null {
  const modelo = texto(p.short_description).match(/Modelo:\s*(\S+)/)?.[1]
  if (!modelo) return null
  const parrafos = [...p.short_description.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => m[1])
    .filter((h) => !/Modelo:/.test(h) && !/btnDescargar|\.pdf/i.test(h))
    .map(texto)
    .filter(Boolean)
  const categorias = p.categories.map((c) => decodificar(c.name).trim().toUpperCase())
  return {
    pais,
    modelo,
    nombre: decodificar(p.name).trim(),
    slug: p.slug,
    descripcion: parrafos.join('\n\n'),
    specs: parsearSpecs(p.description),
    datasheetUrl: p.short_description.match(/href="([^"]+\.pdf)"/i)?.[1],
    imagenes: p.images.map((i) => ({ src: i.src, alt: i.alt, miniatura: i.thumbnail, srcset: i.srcset })),
    categorias: categorias
      .filter((c) => c !== CATEGORIA_NO_ES_CATEGORIA)
      .map((c) => UNIFICAR_CATEGORIA[c] ?? c),
    marca: p.tags.map((t) => t.name.toUpperCase()).find((t) => MARCAS.some((m) => m.nombre === t)),
    nuevo: categorias.includes(CATEGORIA_NO_ES_CATEGORIA),
  }
}

/** Estado de cada datasheet según el inventario (docs/datos/inventario-productos.csv). */
function leerEstadoDatasheets(): Map<string, Record<CodigoPais, string>> {
  const csv = fs.readFileSync(path.join(RAIZ, 'docs/datos/inventario-productos.csv'), 'utf8').trim().split('\n')
  const cab = csv[0].split(',')
  const idx = (c: string) => cab.indexOf(c)
  const mapa = new Map<string, Record<CodigoPais, string>>()
  for (const linea of csv.slice(1)) {
    // Ningún campo usado tiene comas dentro, salvo eventualmente el nombre: se toma desde el final.
    const cols = linea.split(',')
    const desdeFin = (c: string) => cols[cols.length - (cab.length - idx(c))]
    mapa.set(cols[0], { ar: desdeFin('datasheet_AR'), pe: desdeFin('datasheet_PE'), ec: desdeFin('datasheet_EC') })
  }
  return mapa
}

/* ---------- Escritura ---------- */

async function upsert<T extends Record<string, unknown>>(
  payload: Payload,
  collection: 'marcas' | 'categorias' | 'paises' | 'distribuidores' | 'productos',
  where: Record<string, unknown>,
  data: T,
): Promise<{ id: number }> {
  const existente = await payload.find({ collection, where: where as never, limit: 1, depth: 0, draft: true })
  if (existente.docs[0]) {
    return (await payload.update({ collection, id: existente.docs[0].id, data: data as never, context: CTX, depth: 0 })) as { id: number }
  }
  return (await payload.create({ collection, data: data as never, context: CTX, depth: 0 })) as { id: number }
}

const cacheMedia = new Map<string, Promise<number | null>>()

/** Sube cada imagen una sola vez, aunque varios productos la pidan al mismo tiempo. */
function subirImagen(payload: Payload, src: string, alt: string): Promise<number | null> {
  if (!cacheMedia.has(src)) cacheMedia.set(src, subirImagenUnaVez(payload, src, alt))
  return cacheMedia.get(src)!
}

/** Nombre de archivo único por URL de origen: en WordPress hay muchos "IMG-PRINCIPAL-13.jpg" en carpetas distintas. */
function nombreUnico(src: string) {
  const original = decodeURIComponent(src.split('/').pop() || 'imagen')
  const punto = original.lastIndexOf('.')
  const base = slugify(punto > 0 ? original.slice(0, punto) : original) || 'imagen'
  const extension = punto > 0 ? original.slice(punto).toLowerCase() : ''
  const hash = crypto.createHash('sha1').update(src).digest('hex').slice(0, 6)
  return `${base}-${hash}${extension}`
}

async function subirImagenUnaVez(payload: Payload, src: string, alt: string): Promise<number | null> {
  const existente = await payload.find({ collection: 'media', where: { origen: { equals: src } }, limit: 1, depth: 0 })
  if (existente.docs[0]) return existente.docs[0].id
  try {
    const res = await fetch(src)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = Buffer.from(await res.arrayBuffer())
    const nombre = nombreUnico(src)
    const doc = await payload.create({
      collection: 'media',
      data: { alt, origen: src },
      file: { data, name: nombre, mimetype: res.headers.get('content-type') || 'image/jpeg', size: data.length },
      context: CTX,
      depth: 0,
    })
    return doc.id
  } catch (e) {
    console.warn(`  ! No se pudo descargar ${src}: ${(e as Error).message}`)
    return null
  }
}

const mismasSpecs = (a: Spec[], b: Spec[]) =>
  JSON.stringify(a.map((s) => [s.nombre.toUpperCase(), s.valor.toUpperCase()])) ===
  JSON.stringify(b.map((s) => [s.nombre.toUpperCase(), s.valor.toUpperCase()]))

async function enParalelo<T>(items: T[], cantidad: number, fn: (item: T, i: number) => Promise<void>) {
  let siguiente = 0
  await Promise.all(
    Array.from({ length: cantidad }, async () => {
      while (siguiente < items.length) {
        const i = siguiente++
        await fn(items[i], i)
      }
    }),
  )
}

/* ---------- Principal ---------- */

async function main() {
  const payload = await getPayload({ config })
  const subirImagenes = process.env.SUBIR_IMAGENES === '1'
  if (process.env.SOLO_SI_VACIO === '1') {
    const productos = (await payload.count({ collection: 'productos' })).totalDocs
    const conImagenes = subirImagenes
      ? (await payload.count({ collection: 'media' })).totalDocs
      : (await payload.count({ collection: 'productos', where: { 'imagenesExternas.url': { exists: true } } })).totalDocs
    // Si hay productos pero sin imágenes, la carga anterior quedó a medias: se completa (la importación no duplica).
    if (productos > 0 && conImagenes > 0) {
      console.log(`Ya hay ${productos} productos con imágenes: no se importa nada.`)
      process.exit(0)
    }
    console.log(productos ? 'Faltan las imágenes: se completa la carga inicial.' : 'Base vacía: se hace la carga inicial desde los sitios actuales.')
  }
  console.log(subirImagenes ? 'Imágenes: se copian al almacenamiento propio.' : 'Imágenes: se usan los links del WordPress actual (no se copian).')

  // Antes de bajar nada, comprobar que el almacenamiento responde: si no, fallar con un error claro.
  const supabase = configSupabase()
  if (supabase && subirImagenes) {
    await asegurarBucket(supabase)
    console.log(`Almacenamiento listo: bucket "${supabase.bucket}" en ${supabase.url}`)
  }
  const imagenesPorProducto =
    process.env.IMAGENES_POR_PRODUCTO === 'todas' ? Infinity : Number(process.env.IMAGENES_POR_PRODUCTO ?? 3)

  // 1. Leer los tres catálogos.
  const fichas = new Map<string, Partial<Record<CodigoPais, Ficha>>>()
  for (const pais of CODIGOS_PAIS) {
    const productos = await leerCatalogo(pais)
    console.log(`${PAISES[pais].nombre}: ${productos.length} productos`)
    for (const p of productos) {
      const f = aFicha(pais, p)
      if (!f) {
        console.warn(`  ! Sin código de modelo, se omite: ${p.name}`)
        continue
      }
      fichas.set(f.modelo, { ...fichas.get(f.modelo), [pais]: f })
    }
  }
  console.log(`Modelos únicos: ${fichas.size}`)
  const estadoDatasheets = leerEstadoDatasheets()

  // 2. Marcas.
  const idMarca = new Map<string, number>()
  for (const m of MARCAS) {
    const doc = await upsert(payload, 'marcas', { nombre: { equals: m.nombre } }, { ...m, slug: slugify(m.nombre) })
    idMarca.set(m.nombre, doc.id)
  }

  // 3. Categorías: cada una con la marca más frecuente entre sus productos.
  const conteo = new Map<string, Map<string, number>>()
  for (const porPais of fichas.values()) {
    const base = Object.values(porPais)[0]!
    for (const c of new Set(Object.values(porPais).flatMap((f) => f!.categorias))) {
      const m = conteo.get(c) ?? new Map()
      m.set(base.marca ?? 'POWERFIBER', (m.get(base.marca ?? 'POWERFIBER') ?? 0) + 1)
      conteo.set(c, m)
    }
  }
  const idCategoria = new Map<string, number>()
  const ordenadas = [...conteo.entries()]
    .map(([c, m]) => ({ c, marca: [...m.entries()].sort((a, b) => b[1] - a[1])[0][0], total: [...m.values()].reduce((a, b) => a + b, 0) }))
    .sort((a, b) => MARCAS.findIndex((m) => m.nombre === a.marca) - MARCAS.findIndex((m) => m.nombre === b.marca) || b.total - a.total)
  for (const [i, { c, marca }] of ordenadas.entries()) {
    const nombre = NOMBRE_CATEGORIA[c] ?? c
    const doc = await upsert(payload, 'categorias', { slug: { equals: slugify(nombre) } }, { nombre, slug: slugify(nombre), marca: idMarca.get(marca), orden: i + 1 })
    idCategoria.set(c, doc.id)
  }
  console.log(`Marcas: ${idMarca.size} · Categorías: ${idCategoria.size}`)

  // 4. Productos.
  const modelos = [...fichas.keys()].sort()
  let hechos = 0
  let paraRevisar = 0
  await enParalelo(modelos, 4, async (modelo) => {
    const porPais = fichas.get(modelo)!
    const presentes = CODIGOS_PAIS.filter((p) => porPais[p])
    const base = porPais[presentes[0]]!
    const estados = estadoDatasheets.get(modelo)
    const notas: string[] = []
    const slug = slugify(modelo)

    // Datasheet general: el del país base, salvo que esté roto.
    const paisDatasheet = presentes.find((p) => porPais[p]!.datasheetUrl && estados?.[p] !== 'roto (404)') ?? presentes[0]
    const datasheetUrl = porPais[paisDatasheet]!.datasheetUrl

    const nombres = new Set(presentes.map((p) => porPais[p]!.nombre))
    if (nombres.size > 1) notas.push(`Nombre distinto según el país: ${presentes.map((p) => `${PAISES[p].iso}: "${porPais[p]!.nombre}"`).join('; ')}.`)
    const specsDistintas = presentes.filter((p) => !mismasSpecs(porPais[p]!.specs, base.specs))
    if (specsDistintas.length) notas.push(`Especificaciones distintas a ${PAISES[base.pais].nombre} en: ${specsDistintas.map((p) => PAISES[p].nombre).join(', ')}. Confirmar si la diferencia es real.`)
    for (const p of presentes) {
      if (estados?.[p] === 'roto (404)') notas.push(`El datasheet de ${PAISES[p].nombre} estaba roto (404) en el sitio anterior.`)
    }
    if (!datasheetUrl) notas.push('Sin datasheet.')

    // Con SUBIR_IMAGENES se copian; si no, solo se guardan los links (y no se tocan las imágenes propias ya cargadas).
    const imagenes: number[] = []
    if (subirImagenes) {
      for (const img of base.imagenes.slice(0, imagenesPorProducto)) {
        const id = await subirImagen(payload, img.src, img.alt || base.nombre)
        if (id) imagenes.push(id)
      }
    }
    const imagenesExternas = base.imagenes.slice(0, 12).map((i) => ({
      url: i.src,
      miniatura: i.miniatura,
      srcset: i.srcset,
      alt: i.alt || base.nombre,
    }))

    const paises = Object.fromEntries(
      CODIGOS_PAIS.map((p) => {
        const f = porPais[p]
        if (!f) return [p, { disponible: false }]
        const urlPropia = f.datasheetUrl && f.datasheetUrl !== datasheetUrl && estados?.[p] !== 'roto (404)' ? f.datasheetUrl : undefined
        return [
          p,
          {
            disponible: true,
            nombre: f.nombre !== base.nombre ? f.nombre : undefined,
            especificaciones: mismasSpecs(f.specs, base.specs) ? [] : f.specs,
            datasheetUrl: urlPropia,
            slugAnterior: f.slug !== slug ? f.slug : undefined,
          },
        ]
      }),
    )

    await upsert(payload, 'productos', { modelo: { equals: modelo } }, {
      modelo,
      nombre: base.nombre,
      slug,
      marca: idMarca.get(base.marca ?? 'POWERFIBER'),
      categorias: [...new Set(presentes.flatMap((p) => porPais[p]!.categorias))].map((c) => idCategoria.get(c)).filter(Boolean),
      descripcion: base.descripcion,
      especificaciones: base.specs,
      ...(subirImagenes ? { imagenes } : {}),
      imagenesExternas,
      datasheetUrl,
      paises,
      nuevo: presentes.some((p) => porPais[p]!.nuevo),
      revisar: notas.length > 0,
      notasRevision: notas.join('\n') || undefined,
      _status: 'published',
    })
    if (notas.length) paraRevisar++
    hechos++
    if (hechos % 20 === 0) console.log(`  ${hechos}/${modelos.length} productos`)
  })
  console.log(`Productos: ${hechos} (${paraRevisar} marcados para revisión)`)

  // 5. Países.
  const datosPaises = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/datos/paises.json'), 'utf8'))
  for (const p of CODIGOS_PAIS) {
    await upsert(payload, 'paises', { codigo: { equals: p } }, { codigo: p, nombre: PAISES[p].nombre, ...datosPaises[p] })
  }

  // 6. Distribuidores.
  const { distribuidores } = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/datos/distribuidores.json'), 'utf8'))
  for (const [i, d] of (distribuidores as Record<string, string>[]).entries()) {
    const { revisar, ...resto } = d
    await upsert(payload, 'distribuidores', { and: [{ nombre: { equals: d.nombre } }, { pais: { equals: d.pais } }] }, {
      ...resto,
      orden: i + 1,
      revisar: !!revisar,
      notasRevision: revisar,
    })
  }
  console.log(`Distribuidores: ${distribuidores.length}`)

  // 7. Usuario administrador (solo si no hay ninguno).
  const usuarios = await payload.count({ collection: 'users' })
  const produccion = process.env.NODE_ENV === 'production' || !!process.env.VERCEL
  const conDatos = !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD)
  if (usuarios.totalDocs === 0 && (conDatos || !produccion)) {
    const email = process.env.ADMIN_EMAIL || 'admin@powerfiber.local'
    const password = process.env.ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url')
    await payload.create({ collection: 'users', data: { email, password, nombre: 'Administrador', rol: 'admin' } })
    // La contraseña solo se muestra si la generó el script (desarrollo local), nunca en los logs de producción.
    console.log(`\nUsuario administrador creado: ${email}${conDatos ? '' : `\n  contraseña: ${password}\n  (cambiala desde el panel)`}`)
  } else if (usuarios.totalDocs === 0) {
    console.log('\nNo se creó ningún usuario: entrá a /admin para crear el primer administrador.')
  }

  console.log('\nListo.')
  process.exit(0)
}

try {
  await main()
} catch (e) {
  console.error(e)
  process.exit(1)
}
