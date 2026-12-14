import type { CollectionConfig } from 'payload'
import { publico, soloEditores } from '../access/roles'
import { campoSlug } from '../fields/slug'
import { revalidarTodo } from '../hooks/revalidar'

export const Marcas: CollectionConfig = {
  slug: 'marcas',
  labels: { singular: 'Marca', plural: 'Marcas' },
  hooks: { afterChange: [revalidarTodo] },
  admin: { group: 'Catálogo', useAsTitle: 'nombre', defaultColumns: ['nombre', 'orden'] },
  access: { read: publico, create: soloEditores, update: soloEditores, delete: soloEditores },
  defaultSort: 'orden',
  fields: [
    { name: 'nombre', type: 'text', required: true, unique: true },
    campoSlug('nombre'),
    { name: 'bajada', type: 'text', admin: { description: 'Ej.: "Fibra óptica", "Cableado estructurado".' } },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'orden', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
