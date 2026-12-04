import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { CAMPANA_MARCA } from '@/lib/imagenes'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from '../Icono'

/** Tarjeta de marca con la imagen de su campaña. */
export function TarjetaMarca({ marca, pais, grande, verbo }: { marca: MarcaMenu; pais: CodigoPais; grande?: boolean; verbo: string }) {
  const campana = CAMPANA_MARCA[marca.nombre] ?? CAMPANA_MARCA.POWERFIBER
  const categorias = grande ? marca.categorias.slice(0, 8) : marca.categorias.slice(0, 4)
  return (
    <article
      className={cn(
        'group relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-grafito-950 p-6 text-white sm:p-8',
        grande ? 'min-h-[520px] lg:min-h-[640px]' : 'min-h-[340px] lg:min-h-0',
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={campana.imagen}
        alt=""
        loading="lazy"
        style={{ objectPosition: campana.posicion }}
        className="absolute inset-0 -z-20 size-full object-cover transition duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-grafito-950 via-grafito-950/40 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-white/10 ring-inset transition group-hover:ring-marca-400/50" />

      <div className="mt-auto pt-24">
        <span className="mb-3 inline-flex rounded-full border border-white/15 bg-grafito-950/50 px-3 py-1 font-mono text-xs backdrop-blur">{marca.cantidad} productos</span>
        {marca.bajada && <p className={cn('font-display font-semibold tracking-tight', grande ? 'text-3xl sm:text-5xl' : 'text-2xl')}>{marca.bajada}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {categorias.map((c) => (
            <Link
              key={c.slug}
              href={`/${pais}/productos/${c.slug}`}
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm backdrop-blur-md transition hover:border-white/40 hover:bg-white/20"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
        <Link
          href={`/${pais}/productos/${marca.categorias[0]?.slug ?? ''}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-marca-300 transition hover:text-white"
        >
          {verbo} {marca.nombre}
          <span className="flex size-7 items-center justify-center rounded-full bg-white/10 transition group-hover:bg-marca-500">
            <Icono nombre="flecha" tamano={14} />
          </span>
        </Link>
      </div>
    </article>
  )
}
