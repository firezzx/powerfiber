import { cache } from 'react'
import type { Categoria, Distribuidore, Marca, Media, Pais, Producto } from '../payload-types'
import { payloadCliente } from './payload'
import { CODIGOS_PAIS, type CodigoPais } from './paises'

export const obtenerPais = cache(async (codigo: CodigoPais): Promise<Pais | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'paises', where: { codigo: { equals: codigo } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
})

export const obtenerMarcas = cache(async (): Promise<Marca[]> => {
  const payload = await payloadCliente()
  return (await payload.find({ collection: 'marcas', limit: 50, sort: 'orden', depth: 1 })).docs
})

export const obtenerCategorias = cache(async (): Promise<Categoria[]> => {
  const payload = await payloadCliente()
  return (await payload.find({ collection: 'categorias', limit: 200, sort: 'orden', depth: 0 })).docs
})

/** Productos publicados que se venden en el país. */
export const productosDePais = cache(async (pais: CodigoPais): Promise<Producto[]> => {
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

export const productoPorSlug = cache(async (slug: string): Promise<Producto | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'productos', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
  return res.docs[0] ?? null
})

/** Busca un producto por la URL que tenía en el sitio anterior de cualquier país. */
export const productoPorSlugAnterior = cache(async (slug: string): Promise<Producto | null> => {
  const payload = await payloadCliente()
  const res = await payload.find({
    collection: 'productos',
    where: { or: CODIGOS_PAIS.map((p) => ({ [`paises.${p}.slugAnterior`]: { equals: slug } })) },
    limit: 1,
    depth: 0,
  })
  return res.docs[0] ?? null
})

export const todosLosSlugs = async (): Promise<string[]> => {
  const payload = await payloadCliente()
  const res = await payload.find({ collection: 'productos', limit: 2000, depth: 0, select: { slug: true } })
  return res.docs.map((d) => d.slug)
}

export const distribuidoresDePais = cache(async (pais: CodigoPais): Promise<Distribuidore[]> => {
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
