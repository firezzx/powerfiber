import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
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
import { adaptadorSupabase, configSupabase } from './lib/almacenamiento-supabase'
import { conexionBaseDeDatos, secretoPayload, URL_SERVIDOR } from './lib/entorno'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const supabase = configSupabase()

/** En Vercel los archivos van a Supabase Storage; en desarrollo local, a la carpeta /media. */
const almacenamiento = (prefix: string) =>
  supabase
    ? { adapter: adaptadorSupabase(supabase), prefix, disablePayloadAccessControl: true as const }
    : { adapter: null, prefix }

export default buildConfig({
  serverURL: URL_SERVIDOR,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' · Panel PowerFiber',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    avatar: { Component: '/components/admin/Perfil#AvatarAdmin' },
    // Mismo estilo que el sitio: logo, tipografías, inicio propio y acceso al sitio desde la navegación.
    components: {
      graphics: {
        Logo: '/components/admin/Graficos#LogoAdmin',
        Icon: '/components/admin/Graficos#IconoAdmin',
      },
      providers: ['/components/admin/FuentesAdmin#FuentesAdmin'],
      beforeDashboard: ['/components/admin/Bienvenida#Bienvenida'],
      beforeNavLinks: ['/components/admin/MarcaNav#MarcaNav'],
      afterNavLinks: ['/components/admin/VerSitio#VerSitio'],
    },
  },
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: 'es',
    translations: {
      es: {
        general: { payloadSettings: 'Preferencias del panel', adminTheme: 'Tema del panel' },
        authentication: { forceUnlock: 'Forzar desbloqueo' },
      },
    },
  },
  collections: [Productos, Categorias, Marcas, Paises, Distribuidores, Media, Documentos, Users],
  editor: lexicalEditor(),
  secret: secretoPayload(),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      ...conexionBaseDeDatos(),
      // En Vercel cada función abre su propio pool: pocas conexiones por instancia para no agotar las de Supabase.
      max: Number(process.env.DB_POOL_MAX) || (process.env.VERCEL ? 3 : 10),
    },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    cloudStoragePlugin({
      enabled: !!supabase,
      // Mismo esquema de base de datos con y sin Supabase (las migraciones sirven en los dos casos).
      alwaysInsertFields: true,
      collections: { media: almacenamiento('imagenes'), documentos: almacenamiento('documentos') },
    }),
  ],
})
