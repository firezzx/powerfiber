import type { CollectionConfig } from 'payload'
import { publico, soloEditores } from '../access/roles'

/** Imágenes. Payload genera versiones WebP livianas en varios tamaños y permite recortar y elegir el punto de foco. */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Imagen', plural: 'Imágenes' },
  admin: { group: 'Archivos', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: { read: publico, create: soloEditores, update: soloEditores, delete: soloEditores },
  fields: [
    {
      name: 'alt',
      label: 'Texto alternativo',
      type: 'text',
      required: true,
      admin: { description: 'Describe la imagen (accesibilidad y SEO). Ej.: "Caja NAP de 16 puertos abierta".' },
    },
    {
      name: 'origen',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar', description: 'URL original, si vino de la migración.', condition: (d) => !!d?.origen },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    crop: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'miniatura', width: 200, height: 200, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 }, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'tarjeta', width: 600, height: 600, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 }, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'grande', width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true, formatOptions: { format: 'webp', options: { quality: 82 } } },
    ],
    adminThumbnail: 'miniatura',
  },
}
