import Link from 'next/link'
import type { ReactNode } from 'react'
import { Aparecer } from '@/components/efectos/Aparecer'
import { Icono } from '@/components/Icono'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'

/** Franja de título de las páginas internas, con migas de pan y, si hay, una imagen o un bloque al costado. */
export function Cabecera({
  pais,
  titulo,
  bajada,
  migas = [],
  imagen,
  lado,
  extra,
}: {
  pais: CodigoPais
  titulo: ReactNode
  bajada?: ReactNode
  migas?: { texto: string; href?: string }[]
  imagen?: string
  lado?: ReactNode
  extra?: ReactNode
}) {
  const conLado = !!(imagen || lado)
  return (
    <div className="relative isolate -mt-[68px] overflow-hidden border-b border-zinc-100 bg-gradient-to-b from-marca-50/70 to-white pt-[68px]">
      <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -top-24 right-0 -z-10 h-64 w-[40rem] rounded-full bg-marca-300/25 blur-3xl" />
      <div className={cn('contenedor grid items-center gap-8', conLado ? 'py-10 sm:py-14' : 'py-8 sm:py-12', conLado && 'lg:grid-cols-[1fr_1.05fr] lg:gap-14')}>
        <div>
          <nav aria-label="Ruta" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
            <Link href={`/${pais}`} className="hover:text-marca-600">Inicio</Link>
            {migas.map((m) => (
              <span key={m.texto} className="flex items-center gap-1.5">
                <Icono nombre="derecha" tamano={14} className="text-zinc-300" />
                {m.href ? (
                  <Link href={m.href} className="hover:text-marca-600">{m.texto}</Link>
                ) : (
                  <span className="text-grafito">{m.texto}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className={cn('text-4xl font-semibold tracking-tight', conLado ? 'sm:text-6xl' : 'sm:text-5xl')}>{titulo}</h1>
          {bajada && <p className="mt-4 max-w-2xl text-lg text-zinc-500">{bajada}</p>}
          {extra && <div className="mt-6">{extra}</div>}
        </div>
        {imagen && (
          <Aparecer desplazamiento={24} className="relative">
            <div className="relative aspect-[3.2/1] overflow-hidden rounded-[1.75rem] bg-grafito-950 shadow-2xl shadow-marca-900/10 ring-1 ring-zinc-900/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagen} alt="" className="size-full object-cover" />
            </div>
          </Aparecer>
        )}
        {!imagen && lado}
      </div>
    </div>
  )
}
