/** Funciones compartidas para copiar archivos del WordPress actual al almacenamiento propio. */
import crypto from 'crypto'
import type { Payload } from 'payload'
import { slugify } from '../src/fields/slug'

export const CTX = { sinRevalidar: true }

/** Nombre de archivo único por URL de origen: en WordPress hay muchos "IMG-PRINCIPAL-13.jpg" en carpetas distintas. */
export function nombreUnico(src: string) {
  const original = decodeURIComponent(src.split('?')[0].split('/').pop() || 'archivo')
  const punto = original.lastIndexOf('.')
  const base = slugify(punto > 0 ? original.slice(0, punto) : original).slice(0, 80) || 'archivo'
  const extension = punto > 0 ? original.slice(punto).toLowerCase() : ''
  const hash = crypto.createHash('sha1').update(src).digest('hex').slice(0, 6)
  return `${base}-${hash}${extension}`
}

/** Error de descarga con el código HTTP, para distinguir un archivo que ya no existe de un corte de red. */
export class ErrorDescarga extends Error {
  constructor(
    public url: string,
    public estado: number,
  ) {
    super(`HTTP ${estado}`)
  }
  get noExiste() {
    return this.estado === 404 || this.estado === 410
  }
}

async function descargar(url: string) {
  const res = await fetch(url, { headers: { 'User-Agent': 'PowerFiber-migracion' }, signal: AbortSignal.timeout(60_000) })
  if (!res.ok) throw new ErrorDescarga(url, res.status)
  return { data: Buffer.from(await res.arrayBuffer()), tipo: res.headers.get('content-type') || '' }
}

const cache = new Map<string, Promise<number>>()

/** Sube cada archivo una sola vez, aunque varios productos lo pidan al mismo tiempo. Devuelve el id. */
function unaVez(clave: string, fn: () => Promise<number>) {
  if (!cache.has(clave)) {
    const p = fn()
    p.catch(() => cache.delete(clave))
    cache.set(clave, p)
  }
  return cache.get(clave)!
}

export function subirImagen(payload: Payload, src: string, alt: string) {
  return unaVez(`media:${src}`, async () => {
    const existente = await payload.find({ collection: 'media', where: { origen: { equals: src } }, limit: 1, depth: 0 })
    if (existente.docs[0]) return existente.docs[0].id
    const { data, tipo } = await descargar(src)
    const doc = await payload.create({
      collection: 'media',
      data: { alt, origen: src },
      file: { data, name: nombreUnico(src), mimetype: tipo.startsWith('image/') ? tipo : 'image/jpeg', size: data.length },
      context: CTX,
      depth: 0,
    })
    return doc.id
  })
}

export function subirDocumento(payload: Payload, src: string, titulo: string) {
  return unaVez(`doc:${src}`, async () => {
    const existente = await payload.find({ collection: 'documentos', where: { origen: { equals: src } }, limit: 1, depth: 0 })
    if (existente.docs[0]) return existente.docs[0].id
    const { data } = await descargar(src)
    if (data.subarray(0, 5).toString() !== '%PDF-') throw new ErrorDescarga(src, 415)
    const nombre = nombreUnico(src)
    const doc = await payload.create({
      collection: 'documentos',
      data: { titulo, tipo: 'datasheet', origen: src },
      file: { data, name: nombre.endsWith('.pdf') ? nombre : `${nombre}.pdf`, mimetype: 'application/pdf', size: data.length },
      context: CTX,
      depth: 0,
    })
    return doc.id
  })
}

export async function enParalelo<T>(items: T[], cantidad: number, fn: (item: T, i: number) => Promise<void>) {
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
