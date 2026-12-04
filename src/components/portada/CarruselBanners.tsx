'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Icono } from '../Icono'

export type Banner = {
  escritorio: string
  movil?: string
  alt: string
  href: string
  externo?: boolean
}

const DURACION = 6000

/**
 * Banners a todo el ancho: el actual al centro y los vecinos asomando a los costados. Arriba, el encabezado de la
 * sección con flechas y una barra de progreso por banner. Pasa solo y se pausa con el mouse encima.
 */
export function CarruselBanners({
  banners,
  encabezado,
}: {
  banners: Banner[]
  encabezado?: ReactNode
}) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: 'center', duration: 34 })
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)

  const alCambiar = useCallback(() => api && setActual(api.selectedScrollSnap()), [api])
  useEffect(() => {
    if (!api) return
    api.on('select', alCambiar)
    return () => {
      api.off('select', alCambiar)
    }
  }, [api, alCambiar])

  useEffect(() => {
    if (!api || pausado) return
    const t = setTimeout(() => api.scrollNext(), DURACION)
    return () => clearTimeout(t)
  }, [api, actual, pausado])

  return (
    <div role="region" aria-roledescription="carrusel" aria-label="Novedades y promociones">
      <div className="contenedor mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">{encabezado}</div>
        <div className="flex shrink-0 items-center gap-4">
          <div className="flex gap-1.5">
            {banners.map((b, i) => (
              <button
                key={b.escritorio}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Ver ${b.alt}`}
                aria-current={i === actual}
                className={cn(
                  'relative h-1 overflow-hidden rounded-full bg-zinc-200 transition-all duration-500',
                  i === actual ? 'w-10' : 'w-5 hover:bg-zinc-300',
                )}
              >
                {i === actual && (
                  <span
                    key={`${actual}-${pausado}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-marca-500"
                    style={{
                      animation: pausado ? 'none' : `progreso-banner ${DURACION}ms linear forwards`,
                      width: pausado ? '100%' : undefined,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {(['anterior', 'siguiente'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => (dir === 'anterior' ? api?.scrollPrev() : api?.scrollNext())}
                aria-label={dir === 'anterior' ? 'Banner anterior' : 'Banner siguiente'}
                className="inline-flex size-10 items-center justify-center rounded-full border border-zinc-200 text-grafito transition hover:border-marca-300 hover:bg-marca-50 hover:text-marca-600"
              >
                <Icono
                  nombre="flecha"
                  tamano={16}
                  className={dir === 'anterior' ? 'rotate-180' : undefined}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={ref}
        className="overflow-hidden"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
      >
        <div className="flex touch-pan-y">
          {banners.map((b, i) => (
            <div
              key={b.escritorio}
              className="min-w-0 shrink-0 grow-0 basis-[86%] px-1.5 sm:basis-[80%] sm:px-2.5 xl:basis-[min(76%,1240px)]"
            >
              <a
                href={b.href}
                target={b.externo ? '_blank' : undefined}
                rel={b.externo ? 'noopener' : undefined}
                aria-label={b.alt}
                tabIndex={i === actual ? 0 : -1}
                className={cn(
                  'group block overflow-hidden rounded-2xl ring-1 ring-zinc-900/5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-3xl',
                  i === actual ? 'opacity-100' : 'scale-[0.94] opacity-40 hover:opacity-70',
                )}
              >
                <picture>
                  {b.movil && <source media="(max-width: 639px)" srcSet={b.movil} />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={b.escritorio}
                    alt={b.alt}
                    width={2048}
                    height={400}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={cn(
                      'w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02]',
                      b.movil ? 'aspect-square sm:aspect-[2048/400]' : 'aspect-[2048/400]',
                    )}
                  />
                </picture>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
