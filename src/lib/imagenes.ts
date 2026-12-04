/** Imágenes del sitio guardadas en /public (vienen del sitio anterior, así no dependen del WordPress). */

/** Banner de cada categoría que tiene uno. */
export const BANNER_CATEGORIA: Record<string, string> = {
  adss: '/img/categorias/adss.webp',
  'cajas-nap': '/img/categorias/cajas-nap.webp',
  racks: '/img/categorias/racks.webp',
  'accesorios-de-racks': '/img/categorias/accesorios-de-racks.webp',
  blindado: '/img/categorias/blindado.webp',
  'botellas-de-empalme': '/img/categorias/botellas-de-empalme.webp',
  drop: '/img/categorias/drop.webp',
  odf: '/img/categorias/odf.webp',
  patchcords: '/img/categorias/patchcords.webp',
}

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const LOGOS = new Set(['laufquen', 'wireless-tigre', 'sawerin', 'techone-group', 'espacio-wisp', 'hm-net', 'fonexa', 'fiberplan', 'fenbel', 'disnet'])

/** Logo de un distribuidor por su nombre, si está entre los del sitio anterior. */
export function logoDistribuidor(nombre: string): string | undefined {
  const s = slug(nombre)
  const clave = LOGOS.has(s) ? s : [...LOGOS].find((l) => s.startsWith(l))
  return clave ? `/img/distribuidores/${clave}.webp` : undefined
}

/** Logos de una lista de distribuidores (el cargado en el panel o, si no hay, el del sitio anterior), sin repetir. */
export function logosDe(lista: { nombre: string; logo?: unknown }[]): { src: string; nombre: string }[] {
  const vistos = new Set<string>()
  const res: { src: string; nombre: string }[] = []
  for (const d of lista) {
    const propio = typeof d.logo === 'object' && d.logo && 'url' in d.logo ? (d.logo as { url?: string | null }).url : undefined
    const src = propio || logoDistribuidor(d.nombre)
    if (src && !vistos.has(src)) {
      vistos.add(src)
      res.push({ src, nombre: d.nombre })
    }
  }
  return res
}

/** Campañas de cada marca. */
export const CAMPANA_MARCA: Record<string, { imagen: string; posicion?: string }> = {
  POWERFIBER: { imagen: '/img/marcas/fiber.webp', posicion: 'center top' },
  POWERLAN: { imagen: '/img/marcas/lan.webp', posicion: 'center' },
  POWERCAM: { imagen: '/img/marcas/cam.webp', posicion: 'center' },
}
