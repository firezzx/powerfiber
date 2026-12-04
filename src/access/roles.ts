import type { Access, FieldAccess, Where } from 'payload'
import type { User } from '../payload-types'

export const esAdmin = (user?: User | null) => user?.rol === 'admin'
export const esEditor = (user?: User | null) => user?.rol === 'admin' || user?.rol === 'editor'

/** Lectura pública (el sitio muestra estos datos sin iniciar sesión). */
export const publico: Access = () => true

export const soloAdmin: Access = ({ req: { user } }) => esAdmin(user)

export const soloEditores: Access = ({ req: { user } }) => esEditor(user)

export const soloEditoresCampo: FieldAccess = ({ req: { user } }) => esEditor(user)

/**
 * Para colecciones con un campo `pais`: administradores y editores generales pueden todo;
 * un editor de país solo los documentos de sus países.
 */
export const editoresOPaisPropio =
  (campo = 'pais'): Access =>
  ({ req: { user } }) => {
    if (!user) return false
    if (esEditor(user)) return true
    if (user.rol === 'editor-pais' && user.paises?.length) {
      return { [campo]: { in: user.paises } } as Where
    }
    return false
  }
