import crypto from 'crypto'

/**
 * Variables de entorno, con la forma en que las carga la integración Supabase ↔ Vercel.
 * Así no hay que cargar nada a mano en Vercel.
 */

/** Conexión a PostgreSQL: DATABASE_URL (local) o POSTGRES_URL (integración de Supabase, pooler en modo transacción). */
export function conexionBaseDeDatos() {
  const cruda = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || ''
  if (!cruda) return { connectionString: '' }
  const url = new URL(cruda)
  const esSupabase = url.hostname.includes('supabase')
  // `sslmode=require` hace que node-postgres exija validar el certificado, y el de Supabase no valida contra el
  // almacén por defecto: se quita el parámetro y se pide SSL sin esa validación.
  for (const p of ['sslmode', 'supa', 'pgbouncer']) url.searchParams.delete(p)
  return {
    connectionString: url.toString(),
    ssl: esSupabase ? { rejectUnauthorized: false } : undefined,
  }
}

/**
 * Secreto de Payload (firma las sesiones del panel). Si no se define PAYLOAD_SECRET, se deriva de la clave de
 * servicio de Supabase, que ya es secreta: así no hay que inventar ni cargar otra clave.
 */
export function secretoPayload() {
  if (process.env.PAYLOAD_SECRET) return process.env.PAYLOAD_SECRET
  const base = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_JWT_SECRET
  return base ? crypto.createHash('sha256').update(`payload:${base}`).digest('hex') : ''
}

export const URL_SERVIDOR =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
