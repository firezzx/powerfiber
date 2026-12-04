import { cache } from 'react'
import { obtenerCategorias, obtenerMarcas, productosDePais } from './datos'
import type { CodigoPais } from './paises'
import { productoEnPais } from './producto'

export type CategoriaMenu = { slug: string; nombre: string; cantidad: number; imagen?: string }
export type MarcaMenu = { id: number; nombre: string; slug: string; bajada?: string; cantidad: number; categorias: CategoriaMenu[] }

/** Marcas con sus categorías que tienen productos en el país, con cantidad y una imagen de muestra. */
export const menuCatalogo = cache(async (pais: CodigoPais): Promise<MarcaMenu[]> => {
  const [productos, categorias, marcas] = await Promise.all([productosDePais(pais), obtenerCategorias(), obtenerMarcas()])
  const conteo = new Map<number, number>()
  const imagen = new Map<number, string>()
  for (const p of productos) {
    const v = productoEnPais(p, pais)
    for (const c of v.categorias) {
      conteo.set(c.id, (conteo.get(c.id) ?? 0) + 1)
      if (!imagen.has(c.id) && v.imagenes[0]) imagen.set(c.id, v.imagenes[0].tarjeta)
    }
  }
  return marcas
    .map((m) => {
      const cats = categorias
        .filter((c) => (typeof c.marca === 'object' ? c.marca?.id : c.marca) === m.id && conteo.has(c.id))
        .map((c) => ({ slug: c.slug, nombre: c.nombre, cantidad: conteo.get(c.id)!, imagen: imagen.get(c.id) }))
      return {
        id: m.id,
        nombre: m.nombre,
        slug: m.slug,
        bajada: m.bajada ?? undefined,
        cantidad: cats.reduce((s, c) => s + c.cantidad, 0),
        categorias: cats,
      }
    })
    .filter((m) => m.categorias.length)
})

export type ItemBusqueda = { slug: string; nombre: string; modelo: string; marca?: string; imagen?: string; texto: string }
