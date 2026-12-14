import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, PayloadRequest } from 'payload'
import { ETIQUETA_DATOS } from '../lib/etiquetas'
import { CODIGOS_PAIS } from '../lib/paises'

/**
 * Regenera las páginas afectadas por un cambio, para que se vean en segundos sin reconstruir todo el sitio.
 * Fuera de Next.js (por ejemplo, en el script de importación) no hace nada.
 */
async function revalidar(rutas: string[], req: PayloadRequest) {
  if (req.context?.sinRevalidar) return
  try {
    const { revalidatePath, revalidateTag } = await import('next/cache')
    revalidateTag(ETIQUETA_DATOS, { expire: 0 })
    for (const ruta of rutas) revalidatePath(ruta)
  } catch {
    // Sin contexto de Next.js: no hay nada que regenerar.
  }
}

const rutasDeTodosLosPaises = (sufijos: string[]) =>
  CODIGOS_PAIS.flatMap((p) => sufijos.map((s) => `/${p}${s}`))

export const revalidarProducto: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  const slugs = new Set([doc?.slug, previousDoc?.slug].filter(Boolean))
  await revalidar(
    rutasDeTodosLosPaises(['', '/productos', '/indice.json', ...[...slugs].flatMap((s) => [`/producto/${s}`, `/vista/${s}`])]),
    req,
  )
  return doc
}

export const revalidarProductoBorrado: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await revalidar(rutasDeTodosLosPaises(['', '/productos', '/indice.json', `/producto/${doc?.slug}`, `/vista/${doc?.slug}`]), req)
  return doc
}

/** Para cambios que afectan a todo el sitio (marcas, categorías, países, distribuidores). */
export const revalidarTodo: CollectionAfterChangeHook = async ({ doc, req }) => {
  if (req.context?.sinRevalidar) return doc
  try {
    const { revalidatePath, revalidateTag } = await import('next/cache')
    revalidateTag(ETIQUETA_DATOS, { expire: 0 })
    revalidatePath('/', 'layout')
  } catch {
    // Sin contexto de Next.js.
  }
  return doc
}
