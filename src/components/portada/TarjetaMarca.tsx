import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { VideoFondo } from '../efectos/VideoFondo'
import { Icono } from '../Icono'

const MEDIOS: Record<string, { video: string; logo: string }> = {
  POWERFIBER: { video: 'fibra', logo: '/marcas/powerfiber-blanco.webp' },
  POWERLAN: { video: 'lineas', logo: '/marcas/powerlan-blanco.webp' },
  POWERCAM: { video: 'camara', logo: '/marcas/powercam-blanco.webp' },
}

/** Tarjeta de marca con su video de fondo, que cobra vida al pasar el mouse. */
export function TarjetaMarca({ marca, pais, grande, verbo }: { marca: MarcaMenu; pais: CodigoPais; grande?: boolean; verbo: string }) {
  const medio = MEDIOS[marca.nombre] ?? MEDIOS.POWERFIBER
  const categorias = grande ? marca.categorias.slice(0, 10) : marca.categorias.slice(0, 4)
  return (
    <article
      data-video-hover
      className={cn(
        'group relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-grafito-950 p-6 text-white sm:p-8',
        grande ? 'min-h-[440px] lg:min-h-[560px]' : 'min-h-[300px] lg:min-h-0',
      )}
    >
      <VideoFondo
        src={`/videos/${medio.video}.mp4`}
        poster={`/videos/${medio.video}.webp`}
        alPasar
        className="absolute inset-0 -z-20 size-full scale-105 opacity-55 transition-all duration-[1.2s] ease-out group-hover:scale-100 group-hover:opacity-90"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-grafito-950 via-grafito-950/55 to-grafito-950/10" />
      <div aria-hidden className="absolute inset-0 -z-10 rounded-[inherit] ring-1 ring-white/10 ring-inset transition group-hover:ring-marca-400/40" />

      <div className="flex items-start justify-between gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={medio.logo} alt={marca.nombre} width={240} height={102} className={cn('w-auto drop-shadow', grande ? 'h-14 sm:h-16' : 'h-11')} />
        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs backdrop-blur">
          {marca.cantidad} productos
        </span>
      </div>

      <div className="mt-auto pt-16">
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
