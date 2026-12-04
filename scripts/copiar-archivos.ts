/**
 * Copia al almacenamiento propio (Supabase Storage) los datasheets y las imágenes que todavía están en el WordPress,
 * para poder apagarlo sin que se rompa nada.
 *
 *   pnpm copiar-archivos
 *
 * Corre en cada deploy, con un tiempo máximo: si no termina, sigue en el próximo. Cada producto se procesa una sola vez
 * (queda marcado), así que nunca pisa los cambios que se hagan después desde el panel.
 *
 *   - Datasheets: cada link a un PDF se descarga, se sube a "Documentos (PDF)" y se asocia al producto (o al país).
 *     Si el PDF ya no existe en el sitio anterior, se quita el link roto y el producto queda marcado para revisión.
 *   - Imágenes: se suben las que faltan, en el mismo orden que en el sitio anterior.
 *
 * Variables opcionales:
 *   MINUTOS_COPIA   tiempo máximo por corrida (por defecto 12)
 *   COPIA_PARALELO  productos a la vez (por defecto 4)
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { configSupabase } from '../src/lib/almacenamiento-supabase'
import { CODIGOS_PAIS, PAISES } from '../src/lib/paises'
import type { Producto } from '../src/payload-types'
import { CTX, enParalelo, ErrorDescarga, subirDocumento, subirImagen } from './archivos'

const LIMITE = Date.now() + (Number(process.env.MINUTOS_COPIA) || 12) * 60_000
const PARALELO = Number(process.env.COPIA_PARALELO) || 4

const idDe = (v: unknown) => (v && typeof v === 'object' ? (v as { id: number }).id : (v as number | null | undefined))

type Resultado = { completo: boolean; datasheets: number; imagenes: number; rotos: string[] }

async function procesar(payload: Payload, p: Producto): Promise<Resultado> {
  const r: Resultado = { completo: true, datasheets: 0, imagenes: 0, rotos: [] }
  const data: Record<string, unknown> = {}
  const notas: string[] = []

  /** Sube un datasheet. Devuelve el id, null si ya no existe (link roto) o undefined si falló y hay que reintentar. */
  async function datasheet(url: string, donde: string) {
    try {
      const id = await subirDocumento(payload, url, `Datasheet ${p.modelo}${donde ? ` (${donde})` : ''}`)
      r.datasheets++
      return id
    } catch (e) {
      if (e instanceof ErrorDescarga && (e.noExiste || e.estado === 415)) {
        r.rotos.push(url)
        notas.push(`El datasheet${donde ? ` de ${donde}` : ''} no existe en el sitio anterior (${url}). Subir el PDF correcto.`)
        return null
      }
      console.warn(`  ! ${p.modelo}: no se pudo copiar ${url}: ${(e as Error).message}`)
      r.completo = false
      return undefined
    }
  }

  // Datasheet general.
  if (p.datasheetUrl && !idDe(p.datasheet)) {
    const id = await datasheet(p.datasheetUrl, '')
    if (id) data.datasheet = id
    if (id === null) data.datasheetUrl = null
  }

  // Datasheets propios de cada país.
  const paises = structuredClone(p.paises ?? {}) as NonNullable<Producto['paises']>
  let cambioPaises = false
  for (const c of CODIGOS_PAIS) {
    const local = paises[c]
    if (!local?.datasheetUrl || idDe(local.datasheet)) continue
    const id = await datasheet(local.datasheetUrl, PAISES[c].nombre)
    if (id) local.datasheet = id
    if (id === null) local.datasheetUrl = null
    if (id !== undefined) cambioPaises = true
  }
  if (cambioPaises) data.paises = paises

  // Imágenes que faltan, en el orden del sitio anterior, sin tocar las que ya estaban.
  const propias = (p.imagenes ?? []).map(idDe).filter((i): i is number => !!i)
  const origenes = new Set(
    (p.imagenes ?? []).map((m) => (m && typeof m === 'object' ? m.origen : undefined)).filter(Boolean),
  )
  const nuevas: number[] = []
  for (const ext of p.imagenesExternas ?? []) {
    if (origenes.has(ext.url)) continue
    try {
      nuevas.push(await subirImagen(payload, ext.url, ext.alt || p.nombre))
      r.imagenes++
    } catch (e) {
      if (e instanceof ErrorDescarga && e.noExiste) continue
      console.warn(`  ! ${p.modelo}: no se pudo copiar ${ext.url}: ${(e as Error).message}`)
      r.completo = false
    }
  }
  if (nuevas.length) data.imagenes = [...propias, ...nuevas]

  if (notas.length) {
    data.revisar = true
    data.notasRevision = [p.notasRevision, ...notas].filter(Boolean).join('\n')
  }
  if (r.completo) data.archivosCopiados = true
  if (Object.keys(data).length) {
    await payload.update({ collection: 'productos', id: p.id, data, context: CTX, depth: 0 })
  }
  return r
}

async function main() {
  if (!configSupabase() && process.env.COPIAR_SIN_SUPABASE !== '1') {
    console.log('Copia de archivos: no hay Supabase configurado, se omite.')
    return
  }
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'productos',
    where: { archivosCopiados: { not_equals: true } },
    pagination: false,
    depth: 1,
    sort: 'modelo',
  })
  if (!docs.length) {
    console.log('Copia de archivos: no queda nada por copiar del sitio anterior.')
    return
  }
  console.log(`Copia de archivos: ${docs.length} productos por revisar (máximo ${Math.round((LIMITE - Date.now()) / 60000)} min).`)

  let hechos = 0
  let completos = 0
  let datasheets = 0
  let imagenes = 0
  const rotos: string[] = []
  await enParalelo(docs, PARALELO, async (p) => {
    if (Date.now() > LIMITE) return
    try {
      const r = await procesar(payload, p as Producto)
      datasheets += r.datasheets
      imagenes += r.imagenes
      rotos.push(...r.rotos)
      if (r.completo) completos++
    } catch (e) {
      console.warn(`  ! ${p.modelo}: ${(e as Error).message}`)
    }
    hechos++
    if (hechos % 20 === 0) console.log(`  ${hechos}/${docs.length} productos`)
  })

  console.log(`Copia de archivos: ${datasheets} datasheets y ${imagenes} imágenes copiados; ${completos} productos terminados.`)
  if (rotos.length) console.log(`  ${rotos.length} datasheets ya no existían en el sitio anterior: los productos quedaron marcados para revisión.`)
  const faltan = docs.length - completos
  if (faltan) console.log(`  Quedan ${faltan} productos: se siguen copiando en el próximo deploy.`)
}

try {
  await main()
} catch (e) {
  // Nunca frena el deploy: lo que falte se copia en el próximo.
  console.error('Copia de archivos: error, se reintenta en el próximo deploy.', e)
}
process.exit(0)
