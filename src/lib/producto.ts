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
    imagenes: (p.imagenes ?? []).filter((i): i is Media => typeof i === 'object' && !!i),
    marca: typeof p.marca === 'object' ? (p.marca as Marca) : undefined,
    categorias: (p.categorias ?? []).filter((c): c is Categoria => typeof c === 'object' && !!c),
  }
}

export const paisesDisponibles = (p: Producto) => CODIGOS_PAIS.filter((c) => p.paises?.[c]?.disponible)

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
