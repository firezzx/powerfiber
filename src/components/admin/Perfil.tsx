'use client'

import { useAuth, useDocumentInfo, useFormFields } from '@payloadcms/ui'
import { PAISES, esCodigoPais } from '@/lib/paises'

const ROLES: Record<string, string> = {
  admin: 'Administrador',
  editor: 'Editor general',
  'editor-pais': 'Editor de país',
}

/** Iniciales para el avatar: "Juan Pérez" → "JP", "Juan" → "JU". */
export function iniciales(nombre?: string | null, email?: string | null) {
  const texto = (nombre || email?.split('@')[0] || '').trim()
  const partes = texto.split(/\s+/).filter(Boolean)
  if (partes.length >= 2) return (partes[0][0] + partes[1][0]).toUpperCase()
  return texto.slice(0, 2).toUpperCase() || '?'
}

/** Avatar del encabezado del panel: las iniciales del usuario sobre el degradé de la marca. */
export function AvatarAdmin() {
  const { user } = useAuth<{ nombre?: string; email?: string }>()
  return (
    <span className="pf-avatar" aria-hidden>
      {iniciales(user?.nombre, user?.email)}
    </span>
  )
}

/** Tarjeta arriba del formulario de un usuario (y de "Mi cuenta"): avatar, nombre, correo, rol y países. */
export function Perfil() {
  const nombre = useFormFields(([f]) => f.nombre?.value as string | undefined)
  const email = useFormFields(([f]) => f.email?.value as string | undefined)
  const rol = useFormFields(([f]) => f.rol?.value as string | undefined)
  const paises = useFormFields(([f]) => f.paises?.value as string[] | undefined)
  const { user } = useAuth<{ id: number | string }>()
  const { id: idDoc } = useDocumentInfo()
  const esYo = idDoc !== undefined && String(idDoc) === String(user?.id)

  return (
    <div className="pf-perfil">
      <div className="pf-perfil__luz" aria-hidden />
      <span className="pf-avatar pf-avatar--grande" aria-hidden>
        {iniciales(nombre, email)}
      </span>
      <div className="pf-perfil__texto">
        <span className="pf-perfil__nombre">
          {nombre || 'Usuario nuevo'}
          {esYo && <span className="pf-perfil__vos">Vos</span>}
        </span>
        {email && <span className="pf-perfil__email">{email}</span>}
        <span className="pf-perfil__chips">
          {rol && <span className="pf-perfil__rol">{ROLES[rol] ?? rol}</span>}
          {rol === 'editor-pais' &&
            (paises ?? []).filter(esCodigoPais).map((c) => (
              <span key={c} className="pf-perfil__pais">
                {PAISES[c].nombre}
              </span>
            ))}
        </span>
      </div>
    </div>
  )
}
