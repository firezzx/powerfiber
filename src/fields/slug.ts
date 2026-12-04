import type { TextField } from 'payload'

export const slugify = (valor: string) =>
  valor
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Slug para la URL. Si se deja vacío, se genera a partir de otro campo. */
export const campoSlug = (desde: string): TextField => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Parte de la URL. Se genera solo si se deja vacío. Cambiarlo rompe los links existentes.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const origen = data?.[desde]
        return typeof origen === 'string' ? slugify(origen) : value
      },
    ],
  },
})
