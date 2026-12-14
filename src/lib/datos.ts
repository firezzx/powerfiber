import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import type { Categoria, Distribuidore, Marca, Media, Pais, Producto } from '../payload-types'
import { ETIQUETA_DATOS } from './etiquetas'
import { payloadCliente } from './payload'
import { CODIGOS_PAIS, type CodigoPais } from './paises'

/**
 * Guarda el resultado en la caché de datos de Next, compartida entre todas las páginas, los deploys y las visitas.
 * Sin esto, cada página generada volvía a pedir el catálogo entero a la base (el menú de productos está en todas), y
 * un solo deploy transfería más de 1 GB desde Supabase.
 */
const enCache = <A extends unknown[], R>(clave: string, fn: (...args: A) => Promise<R>) =>
  cache(unstable_cache(fn, ['datos', clave], { tags: [ETIQUETA_DATOS], revalidate: 86400 }))

export const obtenerPais = enCache('pais', async (codigo: CodigoPais): Promise<Pais | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'paises', where: { codigo: { equals: codigo } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
})

export const obtenerMarcas = enCache('marcas', async (): Promise<Marca[]> => {
  const payload = await payloadCliente()
  return (await payload.find({ collection: 'marcas', limit: 50, sort: 'orden', depth: 1 })).docs
})

export const obtenerCategorias = enCache('categorias', async (): Promise<Categoria[]> => {
  const payload = await payloadCliente()
  return (await payload.find({ collection: 'categorias', limit: 200, sort: 'orden', depth: 0 })).docs
})

/** Productos publicados que se venden en el país. */
export const productosDePais = enCache('productos-pais', async (pais: CodigoPais): Promise<Producto[]> => {
  const payload = await payloadCliente()
  const res = await payload.find({
    collection: 'productos',
    where: { [`paises.${pais}.disponible`]: { equals: true } },
    limit: 1000,
    depth: 1,
    sort: 'modelo',
  })
  return res.docs
})

export const productoPorSlug = enCache('producto', async (slug: string): Promise<Producto | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'productos', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
  return res.docs[0] ?? null
})

/** Busca un producto por la URL que tenía en el sitio anterior de cualquier país. */
export const productoPorSlugAnterior = enCache('producto-anterior', async (slug: string): Promise<Producto | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({
    collection: 'productos',
    where: { or: CODIGOS_PAIS.map((p) => ({ [`paises.${p}.slugAnterior`]: { equals: slug } })) },
    limit: 1,
    depth: 0,
  })
  return res.docs[0] ?? null
})

export const todosLosSlugs = enCache('slugs', async (): Promise<string[]> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'productos', limit: 2000, depth: 0, select: { slug: true } })
  return res.docs.map((d) => d.slug)
})

export const distribuidoresDePais = enCache('distribuidores', async (pais: CodigoPais): Promise<Distribuidore[]> => {
  const payload = await payloadCliente()
  const res = await payload.find({
    collection: 'distribuidores',
    where: { pais: { equals: pais } },
    limit: 200,
    sort: 'orden',
    depth: 1,
  })
  return res.docs
})

export const esMedia = (m: unknown): m is Media => !!m && typeof m === 'object' && 'url' in m
