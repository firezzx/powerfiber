import type { CollectionConfig, Field } from 'payload'
import { publico, soloEditores } from '../access/roles'
import { campoSlug } from '../fields/slug'
import { revalidarProducto, revalidarProductoBorrado } from '../hooks/revalidar'
import { CODIGOS_PAIS, PAISES } from '../lib/paises'

const campoEspecificaciones = (descripcion?: string): Field => ({
  name: 'especificaciones',
  label: 'Especificaciones técnicas',
  type: 'array',
  labels: { singular: 'Especificación', plural: 'Especificaciones' },
  admin: { description: descripcion, initCollapsed: false },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'nombre', type: 'text', required: true, admin: { width: '50%', placeholder: 'Ej.: Diámetro exterior' } },
        { name: 'valor', type: 'text', required: true, admin: { width: '50%', placeholder: 'Ej.: 7.5 mm' } },
      ],
    },
  ],
})

const grupoPais = (codigo: (typeof CODIGOS_PAIS)[number]): Field => ({
  name: codigo,
  label: `${PAISES[codigo].bandera} ${PAISES[codigo].nombre}`,
  type: 'group',
  fields: [
    {
      name: 'disponible',
      label: `Se vende en ${PAISES[codigo].nombre}`,
      type: 'checkbox',
      defaultValue: false,
    },
    {
      type: 'collapsible',
      label: 'Diferencias para este país (opcional)',
      admin: {
        initCollapsed: true,
        description: 'Completar solo si en este país el producto es distinto. Si se deja vacío, se usan los datos generales.',
        condition: (_, siblingData) => !!siblingData?.disponible,
      },
      fields: [
        { name: 'nombre', label: 'Nombre en este país', type: 'text' },
        campoEspecificaciones('Si se carga, reemplaza por completo las especificaciones generales en este país.'),
        { name: 'datasheet', label: 'Datasheet de este país', type: 'upload', relationTo: 'documentos' },
        { name: 'datasheetUrl', label: 'Datasheet de este país (link externo)', type: 'text' },
      ],
    },
    {
      name: 'slugAnterior',
      label: 'URL en el sitio anterior',
      type: 'text',
      admin: {
        readOnly: true,
        description: 'Se usa para redirigir los links viejos. Lo carga la migración.',
        condition: (_, siblingData) => !!siblingData?.slugAnterior,
      },
    },
  ],
})

export const Productos: CollectionConfig = {
  slug: 'productos',
  labels: { singular: 'Producto', plural: 'Productos' },
  admin: {
    group: 'Catálogo',
    useAsTitle: 'nombre',
    defaultColumns: ['modelo', 'nombre', 'marca', 'categorias', 'revisar', '_status'],
    listSearchableFields: ['modelo', 'nombre'],
    pagination: { defaultLimit: 50 },
    // Botón "Vista previa": abre la ficha en el sitio (Argentina, o el primer país donde se vende).
    preview: (doc) => {
      const paises = (doc?.paises ?? {}) as Record<string, { disponible?: boolean } | undefined>
      const pais = ['ar', 'pe', 'ec'].find((c) => paises[c]?.disponible) ?? 'ar'
      return doc?.slug ? `/${pais}/producto/${doc.slug}` : null
    },
  },
  access: { read: publico, create: soloEditores, update: soloEditores, delete: soloEditores },
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: 'modelo',
  hooks: { afterChange: [revalidarProducto], afterDelete: [revalidarProductoBorrado] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'nombre', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                {
                  name: 'modelo',
                  type: 'text',
                  required: true,
                  unique: true,
                  index: true,
                  admin: { width: '50%', description: 'Código único del producto. Ej.: FIBER-ADSS-80-12.' },
                },
                { name: 'marca', type: 'relationship', relationTo: 'marcas', required: true, admin: { width: '50%' } },
              ],
            },
            { name: 'categorias', label: 'Categorías', type: 'relationship', relationTo: 'categorias', hasMany: true },
            { name: 'descripcion', label: 'Descripción', type: 'textarea', admin: { rows: 5 } },
          ],
        },
        {
          label: 'Especificaciones',
          fields: [campoEspecificaciones()],
        },
        {
          label: 'Imágenes y datasheet',
          fields: [
            {
              name: 'imagenes',
              label: 'Imágenes',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              admin: {
                description:
                  'La primera es la imagen principal. Se pueden reordenar arrastrando. Si se carga alguna, reemplaza a las del sitio anterior.',
              },
            },
            {
              name: 'imagenesExternas',
              label: 'Imágenes del sitio anterior (links)',
              type: 'array',
              labels: { singular: 'Imagen', plural: 'Imágenes' },
              admin: {
                initCollapsed: true,
                description:
                  'Links a las imágenes del WordPress actual, cargados por la migración. Se muestran mientras el producto no tenga imágenes propias. Dejan de verse si se apaga el WordPress.',
              },
              fields: [
                { name: 'url', type: 'text', required: true },
                { name: 'miniatura', type: 'text', admin: { description: 'Versión chica (unos 300 px).' } },
                { name: 'srcset', type: 'textarea', admin: { description: 'Todas las medidas disponibles, como las genera WordPress.' } },
                { name: 'alt', label: 'Texto alternativo', type: 'text' },
              ],
            },
            { name: 'datasheet', type: 'upload', relationTo: 'documentos' },
            {
              name: 'datasheetUrl',
              label: 'Datasheet (link externo)',
              type: 'text',
              admin: { description: 'Temporal: link al PDF en el sitio anterior, hasta subirlo al campo de arriba.' },
            },
          ],
        },
        {
          label: 'Países',
          description: 'En qué países se vende y qué cambia en cada uno.',
          fields: [{ name: 'paises', label: false, type: 'group', fields: CODIGOS_PAIS.map(grupoPais) }],
        },
      ],
    },
    campoSlug('nombre'),
    { name: 'nuevo', label: 'Mostrar como nuevo', type: 'checkbox', admin: { position: 'sidebar' } },
    { name: 'destacado', label: 'Destacado en la portada', type: 'checkbox', admin: { position: 'sidebar' } },
    {
      name: 'revisar',
      label: 'Requiere revisión',
      type: 'checkbox',
      admin: { position: 'sidebar', description: 'Marcado por la migración cuando hay datos para confirmar.' },
    },
    {
      name: 'notasRevision',
      label: 'Qué revisar',
      type: 'textarea',
      admin: { position: 'sidebar', condition: (data) => !!data?.revisar },
    },
    {
      // Lo marca la copia de archivos del WordPress cuando terminó con este producto, para no volver a tocarlo.
      name: 'archivosCopiados',
      type: 'checkbox',
      admin: { hidden: true },
    },
  ],
}
