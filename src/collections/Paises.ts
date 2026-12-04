import type { CollectionConfig } from 'payload'
import { editoresOPaisPropio, publico, soloAdmin } from '../access/roles'
import { revalidarTodo } from '../hooks/revalidar'
import { opcionesPais } from '../lib/paises'

/** Datos de contacto y portada de cada país. */
export const Paises: CollectionConfig = {
  slug: 'paises',
  labels: { singular: 'País', plural: 'Países' },
  typescript: { interface: 'Pais' },
  admin: { group: 'Sitio', useAsTitle: 'nombre', defaultColumns: ['nombre', 'telefono', 'whatsapp', 'email'] },
  access: { read: publico, update: editoresOPaisPropio('codigo'), create: soloAdmin, delete: soloAdmin },
  hooks: { afterChange: [revalidarTodo] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'codigo', type: 'select', options: opcionesPais, required: true, unique: true, admin: { width: '50%' } },
        { name: 'nombre', type: 'text', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contacto',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'telefono', label: 'Teléfono', type: 'text', admin: { width: '50%', placeholder: '0800-362-4567' } },
                {
                  name: 'whatsapp',
                  label: 'WhatsApp',
                  type: 'text',
                  admin: { width: '50%', placeholder: '5491150194005', description: 'Formato internacional, solo números.' },
                },
              ],
            },
            { name: 'email', type: 'email' },
            { name: 'direccion', label: 'Dirección', type: 'text' },
            { name: 'horario', label: 'Horario de atención', type: 'text' },
          ],
        },
        {
          label: 'Portada',
          fields: [
            { name: 'heroTitulo', label: 'Título principal', type: 'text' },
            { name: 'heroTexto', label: 'Texto principal', type: 'textarea' },
            {
              name: 'destacados',
              label: 'Productos destacados',
              type: 'relationship',
              relationTo: 'productos',
              hasMany: true,
              admin: { description: 'Si se deja vacío, se muestran los productos marcados como nuevos.' },
            },
          ],
        },
      ],
    },
  ],
}
