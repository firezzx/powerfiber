import Link from 'next/link'
import { Aparecer } from '@/components/efectos/Aparecer'
import type { ProductoResumen } from '@/components/TarjetaProducto'
import type { CodigoPais } from '@/lib/paises'

/** Mosaico de productos para el costado de la cabecera cuando la categoría no tiene banner. */
export function Mosaico({ pais, productos }: { pais: CodigoPais; productos: ProductoResumen[] }) {
  const lista = productos.filter((p) => p.imagen).slice(0, 4)
  if (lista.length < 2) return null
  return (
    <div className="grid grid-cols-4 gap-3">
      {lista.map((p, i) => (
        <Aparecer key={p.slug} retraso={i * 0.08} desplazamiento={20} className={i % 2 ? 'translate-y-6' : ''}>
          <Link
            href={`/${pais}/producto/${p.slug}`}
            className="group block aspect-square overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-3 shadow-tarjeta transition hover:-translate-y-1 hover:border-marca-200 hover:shadow-tarjeta-hover"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.imagen} alt={p.nombre} className="size-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-110" />
          </Link>
        </Aparecer>
      ))}
    </div>
  )
}
