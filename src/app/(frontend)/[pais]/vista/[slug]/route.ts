import { productoPorSlug } from '@/lib/datos'
import { esCodigoPais } from '@/lib/paises'
import { descripcionLimpia, productoEnPais } from '@/lib/producto'

/** Datos para la vista rápida del catálogo. Se genera la primera vez que se pide y queda en caché. */
export const dynamic = 'force-static'
export const revalidate = 86400
export const generateStaticParams = () => []

export async function GET(_: Request, { params }: { params: Promise<{ pais: string; slug: string }> }) {
  const { pais, slug } = await params
  if (!esCodigoPais(pais)) return new Response('No encontrado', { status: 404 })
  const p = await productoPorSlug(slug)
  if (!p) return new Response('No encontrado', { status: 404 })
  const v = productoEnPais(p, pais)
  return Response.json({
    slug: p.slug,
    nombre: v.nombre,
    modelo: p.modelo,
    marca: v.marca?.nombre,
    categoria: v.categorias[0]?.nombre,
    disponible: v.disponible,
    descripcion: descripcionLimpia(p.descripcion).split(/\n{2,}/)[0]?.slice(0, 280) || undefined,
    imagenes: v.imagenes.slice(0, 6).map((i) => ({ src: i.src, srcSet: i.srcSet, miniatura: i.miniatura, alt: i.alt })),
    especificaciones: v.especificaciones.slice(0, 8),
    datasheetUrl: v.datasheetUrl,
  })
}
