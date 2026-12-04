import type { Categoria, Documento, Marca, Media, Producto } from '../payload-types'
import { CODIGOS_PAIS, type CodigoPais } from './paises'

export type Spec = { nombre: string; valor: string }

/** Datos de un producto tal como se ven en un país: aplica las diferencias de ese país sobre los datos generales. */
export function productoEnPais(p: Producto, pais: CodigoPais) {
  const local = p.paises?.[pais]
  const docUrl = (d: number | Documento | null | undefined) => (d && typeof d === 'object' ? d.url : undefined)
  const especificaciones: Spec[] = (local?.especificaciones?.length ? local.especificaciones : p.especificaciones) ?? []
  return {
    disponible: !!local?.disponible,
    nombre: local?.nombre || p.nombre,
    especificaciones,
    datasheetUrl: docUrl(local?.datasheet) || local?.datasheetUrl || docUrl(p.datasheet) || p.datasheetUrl || undefined,
    imagenes: imagenesDe(p),
    marca: typeof p.marca === 'object' ? (p.marca as Marca) : undefined,
    categorias: (p.categorias ?? []).filter((c): c is Categoria => typeof c === 'object' && !!c),
  }
}

export const paisesDisponibles = (p: Producto) => CODIGOS_PAIS.filter((c) => p.paises?.[c]?.disponible)

/** Una imagen lista para mostrar, venga del almacenamiento propio o de un link al sitio anterior. */
export type ImagenVista = { src: string; srcSet?: string; tarjeta: string; miniatura: string; alt: string }

/** Del srcset de WordPress, la medida más chica que tenga al menos `ancho` píxeles. */
function medidaDeSrcset(srcset: string | null | undefined, ancho: number): string | undefined {
  const opciones = (srcset ?? '')
    .split(',')
    .map((parte) => parte.trim().split(/\s+/))
    .map(([url, w]) => ({ url, w: parseInt(w, 10) }))
    .filter((o) => o.url && o.w)
    .sort((a, b) => a.w - b.w)
  return (opciones.find((o) => o.w >= ancho) ?? opciones.at(-1))?.url
}

/** Las imágenes propias si hay; si no, los links a las del sitio anterior. */
function imagenesDe(p: Producto): ImagenVista[] {
  const propias = (p.imagenes ?? []).filter((i): i is Media => typeof i === 'object' && !!i && !!i.url)
  if (propias.length) {
    return propias.map((m) => ({
      src: urlTamano(m, 'grande')!,
      srcSet: srcSet(m),
      tarjeta: urlTamano(m, 'tarjeta')!,
      miniatura: urlTamano(m, 'miniatura')!,
      alt: m.alt,
    }))
  }
  return (p.imagenesExternas ?? []).map((e) => ({
    src: e.url,
    srcSet: e.srcset || undefined,
    tarjeta: medidaDeSrcset(e.srcset, 600) || e.miniatura || e.url,
    miniatura: e.miniatura || e.url,
    alt: e.alt || p.nombre,
  }))
}

/** srcset con los tamaños que genera Payload. */
export function srcSet(m: Media) {
  const tamanos = m.sizes ?? {}
  return Object.values(tamanos)
    .filter((t): t is { url: string; width: number } => !!t?.url && !!t?.width)
    .map((t) => `${t.url} ${t.width}w`)
    .join(', ')
}

export const urlTamano = (m: Media | undefined, tamano: 'miniatura' | 'tarjeta' | 'grande') =>
  m?.sizes?.[tamano]?.url || m?.url || undefined

/**
 * Descripción lista para mostrar. Las importadas de WordPress terminan con una línea suelta "Video" (allá iba el
 * video incrustado); acá los videos tienen su propia sección, así que esa línea se descarta.
 */
export const descripcionLimpia = (texto?: string | null) =>
  (texto ?? '')
    .split('\n')
    .filter((l) => !/^\s*videos?\s*:?\s*$/i.test(l))
    .join('\n')
    .trim()
