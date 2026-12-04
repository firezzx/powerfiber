import type { ProductoResumen } from '@/components/TarjetaProducto'
import { textoBusqueda } from '@/lib/busqueda'
import type { CodigoPais } from '@/lib/paises'
import { productoEnPais } from '@/lib/producto'
import type { Producto } from '@/payload-types'

/** Datos mínimos para una tarjeta: es lo único que viaja al navegador en el catálogo. */
export function resumir(p: Producto, pais: CodigoPais): ProductoResumen {
  const v = productoEnPais(p, pais)
  return {
    slug: p.slug,
    modelo: p.modelo,
    nombre: v.nombre,
    marca: v.marca?.nombre,
    imagen: v.imagenes[0]?.tarjeta,
    imagen2: v.imagenes[1]?.tarjeta,
    nuevo: !!p.nuevo,
    categorias: v.categorias.map((c) => c.slug),
    specs: v.especificaciones.slice(0, 3).map((s) => `${s.nombre}: ${s.valor}`),
    texto: textoBusqueda([v.nombre, p.modelo, v.marca?.nombre, ...v.categorias.map((c) => c.nombre)]),
  }
}
