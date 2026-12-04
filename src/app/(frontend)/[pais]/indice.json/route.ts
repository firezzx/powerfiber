import { textoBusqueda } from '@/lib/busqueda'
import { menuCatalogo, type ItemBusqueda } from '@/lib/catalogo'
import { productosDePais } from '@/lib/datos'
import { CODIGOS_PAIS, esCodigoPais } from '@/lib/paises'
import { productoEnPais } from '@/lib/producto'

/** Índice del buscador rápido (Ctrl+K). Es estático: se genera al publicar y se regenera al editar un producto. */
export const dynamic = 'force-static'
export const generateStaticParams = () => CODIGOS_PAIS.map((pais) => ({ pais }))

export async function GET(_: Request, { params }: { params: Promise<{ pais: string }> }) {
  const { pais } = await params
  if (!esCodigoPais(pais)) return new Response('No encontrado', { status: 404 })
  const [productos, marcas] = await Promise.all([productosDePais(pais), menuCatalogo(pais)])
  const items: ItemBusqueda[] = productos.map((p) => {
    const v = productoEnPais(p, pais)
    return {
      slug: p.slug,
      nombre: v.nombre,
      modelo: p.modelo,
      marca: v.marca?.nombre,
      imagen: v.imagenes[0]?.miniatura,
      texto: textoBusqueda([v.nombre, p.modelo, v.marca?.nombre, ...v.categorias.map((c) => c.nombre)]),
    }
  })
  const categorias = marcas.flatMap((m) => m.categorias.map((c) => ({ slug: c.slug, nombre: c.nombre, cantidad: c.cantidad, marca: m.nombre })))
  return Response.json({ productos: items, categorias })
}
