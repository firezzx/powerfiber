import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'

/**
 * Guarda imágenes y PDFs en Supabase Storage con su API HTTP, usando la clave de servicio que la integración
 * Supabase ↔ Vercel carga sola en el proyecto. No hace falta crear claves S3 a mano.
 * El bucket es público: los archivos se sirven directo desde Supabase, sin pasar por el servidor.
 */

export type ConfigSupabase = { url: string; clave: string; bucket: string }

export function configSupabase(): ConfigSupabase | null {
  const cruda = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim()
  const clave = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '').trim()
  if (!cruda || !clave) return null
  // Solo el origen: el panel de Supabase a veces muestra la URL con la ruta de la API (…/rest/v1/).
  let url: string
  try {
    url = new URL(cruda.includes('://') ? cruda : `https://${cruda}`).origin
  } catch {
    throw new Error(`SUPABASE_URL no es una URL válida: "${cruda}". Debe ser https://<proyecto>.supabase.co`)
  }
  return { url, clave, bucket: process.env.SUPABASE_BUCKET || 'media' }
}

const encabezados = ({ clave }: ConfigSupabase): Record<string, string> => ({
  apikey: clave,
  // Las claves clásicas (JWT) van también como Bearer; las nuevas (sb_secret_…) solo en `apikey`.
  ...(clave.startsWith('eyJ') ? { Authorization: `Bearer ${clave}` } : {}),
})

const rutaCodificada = (ruta: string) => ruta.split('/').map(encodeURIComponent).join('/')

export const urlPublica = (c: ConfigSupabase, ruta: string) =>
  `${c.url}/storage/v1/object/public/${c.bucket}/${rutaCodificada(ruta)}`

let bucketListo: Promise<void> | null = null

/** Crea el bucket público si no existe. Se llama una vez por proceso. */
export function asegurarBucket(c: ConfigSupabase): Promise<void> {
  bucketListo ??= (async () => {
    const res = await fetch(`${c.url}/storage/v1/bucket`, {
      method: 'POST',
      headers: { ...encabezados(c), 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: c.bucket, name: c.bucket, public: true }),
    })
    if (res.ok) return
    const texto = await res.text()
    // Si ya existe, Supabase responde 400/409 con "already exists".
    if (/already exists|Duplicate/i.test(texto)) return
    bucketListo = null
    throw new Error(`No se pudo crear el bucket "${c.bucket}" en Supabase: HTTP ${res.status} ${texto}`)
  })()
  return bucketListo
}

export const adaptadorSupabase =
  (c: ConfigSupabase): Adapter =>
  () => ({
    name: 'supabase-storage',
    async handleUpload({ file, storageFilePath }) {
      await asegurarBucket(c)
      const res = await fetch(`${c.url}/storage/v1/object/${c.bucket}/${rutaCodificada(storageFilePath)}`, {
        method: 'POST',
        headers: {
          ...encabezados(c),
          'Content-Type': file.mimeType,
          'x-upsert': 'true',
          'Cache-Control': 'max-age=31536000',
        },
        body: new Uint8Array(file.buffer),
      })
      if (!res.ok) throw new Error(`Supabase Storage rechazó ${storageFilePath}: HTTP ${res.status} ${await res.text()}`)
    },
    async handleDelete({ storageFilePath }) {
      const res = await fetch(`${c.url}/storage/v1/object/${c.bucket}`, {
        method: 'DELETE',
        headers: { ...encabezados(c), 'Content-Type': 'application/json' },
        body: JSON.stringify({ prefixes: [storageFilePath] }),
      })
      if (!res.ok && res.status !== 404) {
        throw new Error(`Supabase Storage no pudo borrar ${storageFilePath}: HTTP ${res.status}`)
      }
    },
    generateURL: ({ filename, prefix }) => urlPublica(c, prefix ? `${prefix}/${filename}` : filename),
    async staticHandler(_req, { params }) {
      const ruta = params.prefix ? `${params.prefix}/${params.filename}` : params.filename
      const res = await fetch(urlPublica(c, ruta))
      if (!res.ok) return new Response('No encontrado', { status: 404 })
      return new Response(res.body, {
        headers: {
          'Content-Type': res.headers.get('content-type') || 'application/octet-stream',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      })
    },
  })
