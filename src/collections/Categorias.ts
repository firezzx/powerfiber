import type { CollectionConfig } from 'payload'
import { publico, soloEditores } from '../access/roles'
import { campoSlug } from '../fields/slug'
import { revalidarTodo } from '../hooks/revalidar'

export const Categorias: CollectionConfig = {
  slug: 'categorias',
  labels: { singular: 'Categoría', plural: 'Categorías' },
  hooks: { afterChange: [revalidarTodo] },
  admin: { group: 'Catálogo', useAsTitle: 'nombre', defaultColumns: ['nombre', 'marca', 'orden'] },
  access: { read: publico, create: soloEditores, update: soloEditores, delete: soloEditores },
  defaultSort: 'orden',
  fields: [
    { name: 'nombre', type: 'text', required: true, unique: true },
    campoSlug('nombre'),
    { name: 'marca', type: 'relationship', relationTo: 'marcas', required: true },
    { name: 'orden', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
