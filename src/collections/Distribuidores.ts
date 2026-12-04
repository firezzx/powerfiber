import type { CollectionConfig } from 'payload'
import { editoresOPaisPropio, esEditor, publico } from '../access/roles'
import { revalidarTodo } from '../hooks/revalidar'
import { opcionesPais } from '../lib/paises'

export const Distribuidores: CollectionConfig = {
  slug: 'distribuidores',
  labels: { singular: 'Distribuidor', plural: 'Distribuidores' },
  admin: { group: 'Sitio', useAsTitle: 'nombre', defaultColumns: ['nombre', 'pais', 'tipo', 'localidad'] },
  access: {
    read: publico,
    create: ({ req: { user } }) => esEditor(user) || user?.rol === 'editor-pais',
    update: editoresOPaisPropio('pais'),
    delete: editoresOPaisPropio('pais'),
  },
  defaultSort: 'orden',
  hooks: { afterChange: [revalidarTodo] },
  fields: [
    { name: 'nombre', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'pais',
          label: 'País',
          type: 'select',
          options: opcionesPais,
          required: true,
          admin: { width: '50%' },
          validate: (valor: unknown, { req }: { req: { user?: { rol?: string | null; paises?: string[] | null } | null } }) => {
            const user = req.user
            if (user?.rol === 'editor-pais' && !user.paises?.includes(String(valor))) {
              return 'Solo podés cargar distribuidores de tus países.'
            }
            return true
          },
        },
        {
          name: 'tipo',
          type: 'select',
          defaultValue: 'distribuidor',
          options: [
            { label: 'Distribuidor master', value: 'master' },
            { label: 'Distribuidor', value: 'distribuidor' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'localidad', type: 'text', admin: { width: '50%', placeholder: 'Ej.: CABA, Lima, Quito' } },
        { name: 'direccion', label: 'Dirección', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'telefono', label: 'Teléfono', type: 'text', admin: { width: '33%' } },
        { name: 'email', type: 'email', admin: { width: '33%' } },
        { name: 'web', type: 'text', admin: { width: '33%' } },
      ],
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'orden', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    { name: 'revisar', label: 'Requiere revisión', type: 'checkbox', admin: { position: 'sidebar' } },
    { name: 'notasRevision', label: 'Qué revisar', type: 'textarea', admin: { position: 'sidebar', condition: (d) => !!d?.revisar } },
  ],
}
