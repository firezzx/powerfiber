import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Categorias } from './collections/Categorias'
import { Distribuidores } from './collections/Distribuidores'
import { Documentos } from './collections/Documentos'
import { Marcas } from './collections/Marcas'
import { Media } from './collections/Media'
import { Paises } from './collections/Paises'
import { Productos } from './collections/Productos'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/** Con las variables S3_* (Supabase Storage) los archivos van a la nube; sin ellas, a la carpeta local /media. */
const usarS3 = Boolean(process.env.S3_BUCKET && process.env.S3_ENDPOINT)

/**
 * URL pública del bucket (Supabase: https://<proyecto>.supabase.co/storage/v1/object/public/<bucket>).
 * Con ella las imágenes se sirven directo desde el almacenamiento, sin pasar por el servidor: más rápido y más barato.
 */
const urlPublicaS3 = process.env.S3_PUBLIC_URL?.replace(/\/+$/, '')

const archivoPublico = (prefijo: string) =>
  urlPublicaS3
    ? {
        prefix: prefijo,
        disablePayloadAccessControl: true as const,
        generateFileURL: ({ filename, prefix }: { filename: string; prefix?: string }) =>
          `${urlPublicaS3}/${prefix ? `${prefix}/` : ''}${filename}`,
      }
    : { prefix: prefijo }

const URL_SERVIDOR =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

export default buildConfig({
  serverURL: URL_SERVIDOR,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Panel PowerFiber' },
    avatar: 'default',
  },
  i18n: { supportedLanguages: { es }, fallbackLanguage: 'es' },
  collections: [Productos, Categorias, Marcas, Paises, Distribuidores, Media, Documentos, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // En Vercel cada función abre su propio pool: pocas conexiones por instancia para no agotar las de Supabase.
      max: Number(process.env.DB_POOL_MAX) || (process.env.VERCEL ? 3 : 10),
    },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: usarS3
    ? [
        s3Storage({
          collections: { media: archivoPublico('imagenes'), documentos: archivoPublico('documentos') },
          bucket: process.env.S3_BUCKET!,
          // Sube directo desde el navegador al almacenamiento y evita el límite de 4,5 MB por archivo de Vercel.
          // Requiere CORS en el bucket: se activa con S3_CLIENT_UPLOADS=1.
          clientUploads: process.env.S3_CLIENT_UPLOADS === '1',
          config: {
            endpoint: process.env.S3_ENDPOINT,
            region: process.env.S3_REGION,
            forcePathStyle: true,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID!,
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
            },
          },
        }),
      ]
    : [],
})
