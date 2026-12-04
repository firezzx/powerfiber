import Link from 'next/link'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'

export type ProductoResumen = {
  slug: string
  modelo: string
  nombre: string
  marca?: string
  imagen?: string
  imagen2?: string
  nuevo?: boolean
  texto: string
  categorias: string[]
  specs?: string[]
}

type Props = {
  p: ProductoResumen
  pais: CodigoPais
  className?: string
  prioridad?: boolean
  /** Vista en fila (catálogo en modo lista). */
  fila?: boolean
  /** Si se pasa, aparece el botón de vista rápida. */
  alVistaRapida?: (slug: string) => void
}

function Imagenes({ p, prioridad, className }: { p: ProductoResumen; prioridad?: boolean; className?: string }) {
  if (!p.imagen) {
    return (
      <span className={cn('flex size-full items-center justify-center text-zinc-300', className)}>
        <Icono nombre="cajas" tamano={36} />
      </span>
    )
  }
  return (
    <>
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src={p.imagen}
        alt={p.nombre}
        width={600}
        height={600}
        loading={prioridad ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'absolute inset-0 size-full object-contain mix-blend-multiply transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]',
          p.imagen2 && 'group-hover:opacity-0',
          className,
        )}
      />
      {p.imagen2 && (
        <img
          src={p.imagen2}
          alt=""
          width={600}
          height={600}
          loading="lazy"
          decoding="async"
          className={cn('absolute inset-0 size-full scale-95 object-contain opacity-0 mix-blend-multiply transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100', className)}
        />
      )}
      {/* eslint-enable @next/next/no-img-element */}
    </>
  )
}

/** Tarjeta de producto. Toda la tarjeta es un link; al pasar el mouse muestra la segunda imagen. */
export function TarjetaProducto({ p, pais, className, prioridad, fila, alVistaRapida }: Props) {
  const href = `/${pais}/producto/${p.slug}`
  const vistaRapida = alVistaRapida && (
    <button
      type="button"
      onClick={() => alVistaRapida(p.slug)}
      className={cn(
        'z-10 inline-flex items-center gap-1.5 rounded-full bg-grafito/90 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur transition-all duration-300 hover:bg-marca-500 focus-visible:opacity-100',
        fila ? 'relative' : 'absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100',
      )}
    >
      <Icono nombre="ampliar" tamano={13} /> Vista rápida
    </button>
  )

  if (fila) {
    return (
      <div className={cn('group relative flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-3 transition-all duration-300 hover:border-marca-200 hover:shadow-tarjeta-hover sm:gap-6 sm:p-4', className)}>
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-white sm:size-32">
          <Imagenes p={p} prioridad={prioridad} className="p-2" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {p.marca && <span className="text-[11px] font-semibold tracking-wider text-marca-600 uppercase">{p.marca}</span>}
            {p.nuevo && <span className="rounded-full bg-marca-500 px-1.5 py-px text-[10px] font-semibold text-white">Nuevo</span>}
          </div>
          <h3 className="mt-1 line-clamp-2 font-sans text-base font-medium">
            <Link href={href} className="after:absolute after:inset-0 after:rounded-3xl">{p.nombre}</Link>
          </h3>
          <p className="mt-1 font-mono text-xs text-zinc-500">{p.modelo}</p>
          {!!p.specs?.length && (
            <ul className="mt-3 hidden flex-wrap gap-1.5 md:flex">
              {p.specs.map((s) => (
                <li key={s} className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600">{s}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="hidden shrink-0 flex-col items-end gap-2 sm:flex">
          {vistaRapida}
          <span className="inline-flex items-center gap-1 text-sm font-medium text-marca-600">
            Ver ficha <Icono nombre="flecha" tamano={14} />
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-tarjeta transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-marca-200 hover:shadow-tarjeta-hover',
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <div className="absolute inset-5 sm:inset-6">
          <Imagenes p={p} prioridad={prioridad} />
        </div>
        {p.nuevo && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-marca-500 to-celeste px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
            <Icono nombre="nuevo" tamano={12} /> Nuevo
          </span>
        )}
        {vistaRapida}
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-zinc-100 p-4">
        {p.marca && <span className="text-[11px] font-semibold tracking-wider text-marca-600 uppercase">{p.marca}</span>}
        <h3 className="line-clamp-2 font-sans text-[15px] leading-snug font-medium text-grafito">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
            {p.nombre}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="truncate font-mono text-xs text-zinc-500">{p.modelo}</span>
          <span className="flex size-7 shrink-0 -translate-x-1 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 transition-all duration-300 group-hover:translate-x-0 group-hover:bg-marca-500 group-hover:text-white">
            <Icono nombre="flecha" tamano={14} />
          </span>
        </div>
      </div>
    </div>
  )
}
