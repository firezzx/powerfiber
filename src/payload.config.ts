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

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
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
    pool: { connectionString: process.env.DATABASE_URL || '' },
  }),
  sharp,
  plugins: usarS3
    ? [
        s3Storage({
          collections: { media: true, documentos: true },
          bucket: process.env.S3_BUCKET!,
          // Sube los archivos directo desde el navegador al almacenamiento: evita el límite de tamaño de Vercel.
          clientUploads: true,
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
