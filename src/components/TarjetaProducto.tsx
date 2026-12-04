import Link from 'next/link'
import type { CodigoPais } from '@/lib/paises'
import { Icono } from './Icono'

export type ProductoResumen = {
  slug: string
  modelo: string
  nombre: string
  marca?: string
  imagen?: string
  nuevo?: boolean
  texto: string
  categorias: string[]
}

export function TarjetaProducto({ p, pais }: { p: ProductoResumen; pais: CodigoPais }) {
  return (
    <Link href={`/${pais}/producto/${p.slug}`} className="tarjeta">
      <div className="tarjeta__imagen">
        {p.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.imagen} alt={p.nombre} width={300} height={300} loading="lazy" decoding="async" />
        ) : (
          <span className="tarjeta__sin-imagen">Sin imagen</span>
        )}
        {p.nuevo && (
          <span className="etiqueta etiqueta--nuevo">
            <Icono nombre="nuevo" tamano={12} /> Nuevo
          </span>
        )}
      </div>
      <div className="tarjeta__cuerpo">
        {p.marca && <span className="tarjeta__marca">{p.marca}</span>}
        <h3 className="tarjeta__nombre">{p.nombre}</h3>
        <span className="tarjeta__modelo">{p.modelo}</span>
        <span className="tarjeta__ver">
          Ver ficha <Icono nombre="flecha" tamano={16} />
        </span>
      </div>
    </Link>
  )
}
