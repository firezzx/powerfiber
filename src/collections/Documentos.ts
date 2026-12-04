import type { CollectionConfig } from 'payload'
import { publico, soloEditores } from '../access/roles'

/** Datasheets, catálogos y otros PDFs. Un solo lugar para todos los países. */
export const Documentos: CollectionConfig = {
  slug: 'documentos',
  labels: { singular: 'Documento', plural: 'Documentos (PDF)' },
  admin: { group: 'Archivos', useAsTitle: 'titulo', defaultColumns: ['titulo', 'tipo', 'filename', 'updatedAt'] },
  access: { read: publico, create: soloEditores, update: soloEditores, delete: soloEditores },
  fields: [
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    {
      name: 'tipo',
      type: 'select',
      defaultValue: 'datasheet',
      options: [
        { label: 'Datasheet', value: 'datasheet' },
        { label: 'Catálogo', value: 'catalogo' },
        { label: 'Manual', value: 'manual' },
        { label: 'Otro', value: 'otro' },
      ],
    },
    {
      name: 'origen',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar', description: 'URL original, si vino de la migración.', condition: (d) => !!d?.origen },
    },
  ],
  upload: { mimeTypes: ['application/pdf'] },
}
