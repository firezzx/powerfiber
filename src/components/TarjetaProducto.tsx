import Link from 'next/link'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'
import { Insignia } from './ui/insignia'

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

export function TarjetaProducto({ p, pais, className, prioridad }: { p: ProductoResumen; pais: CodigoPais; className?: string; prioridad?: boolean }) {
  return (
    <Link
      href={`/${pais}/producto/${p.slug}`}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-tarjeta transition-all duration-300 hover:-translate-y-1 hover:border-marca-200 hover:shadow-tarjeta-hover',
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        {p.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.imagen}
            alt={p.nombre}
            width={600}
            height={600}
            loading={prioridad ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-contain p-6 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-zinc-300">
            <Icono nombre="cajas" tamano={40} />
          </span>
        )}
        {p.nuevo && (
          <Insignia variante="nuevo" className="absolute top-3 left-3">
            <Icono nombre="nuevo" tamano={12} /> Nuevo
          </Insignia>
        )}
        <span className="absolute right-3 bottom-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-marca-500 text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Icono nombre="externo" tamano={16} />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-zinc-100 p-4">
        {p.marca && <span className="text-[11px] font-semibold tracking-wider text-marca-600 uppercase">{p.marca}</span>}
        <h3 className="line-clamp-2 font-sans text-[15px] leading-snug font-medium text-grafito">{p.nombre}</h3>
        <span className="mt-auto pt-2 font-mono text-xs text-zinc-500">{p.modelo}</span>
      </div>
    </Link>
  )
}
