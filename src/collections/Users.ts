import type { CollectionConfig } from 'payload'
import { esAdmin, soloAdmin } from '../access/roles'
import { opcionesPais } from '../lib/paises'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Usuario', plural: 'Usuarios' },
  admin: {
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'email', 'rol', 'paises'],
    group: 'Administración',
  },
  auth: true,
  access: {
    // Cada usuario puede ver y editar su propio perfil; el resto, solo administradores.
    read: ({ req: { user } }) => (esAdmin(user) ? true : user ? { id: { equals: user.id } } : false),
    update: ({ req: { user } }) => (esAdmin(user) ? true : user ? { id: { equals: user.id } } : false),
    create: soloAdmin,
    delete: soloAdmin,
  },
  fields: [
    // Tarjeta con avatar, nombre, rol y países arriba del formulario (también en "Mi cuenta").
    { name: 'perfil', type: 'ui', admin: { components: { Field: '/components/admin/Perfil#Perfil' } } },
    { name: 'nombre', type: 'text', required: true },
    {
      name: 'rol',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: { update: ({ req: { user } }) => esAdmin(user) },
      options: [
        { label: 'Administrador (todo, incluidos usuarios)', value: 'admin' },
        { label: 'Editor general (productos y contenido de todos los países)', value: 'editor' },
        { label: 'Editor de país (contacto, portada y distribuidores de su país)', value: 'editor-pais' },
      ],
    },
    {
      name: 'paises',
      label: 'Países que puede editar',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      options: opcionesPais,
      access: { update: ({ req: { user } }) => esAdmin(user) },
      admin: {
        condition: (data) => data?.rol === 'editor-pais',
        description: 'Solo para editores de país.',
      },
    },
  ],
}
