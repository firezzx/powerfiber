'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export type Banner = { escritorio: string; movil?: string; alt: string; href: string; externo?: boolean }

const DURACION = 5500

/** Banners del sitio con pase automático, barra de progreso y deslizamiento con el dedo. Se pausa con el mouse encima. */
export function CarruselBanners({ banners }: { banners: Banner[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true, duration: 32 })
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
    <div onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)} role="region" aria-roledescription="carrusel" aria-label="Novedades y promociones">
      <div ref={ref} className="overflow-hidden rounded-3xl sm:rounded-[2rem]">
        <div className="flex touch-pan-y">
          {banners.map((b, i) => (
            <a
              key={b.escritorio}
              href={b.href}
              target={b.externo ? '_blank' : undefined}
              rel={b.externo ? 'noopener' : undefined}
              className="group relative min-w-0 shrink-0 grow-0 basis-full overflow-hidden"
              aria-label={b.alt}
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
                  className={cn('w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]', b.movil ? 'aspect-square sm:aspect-[2048/400]' : 'aspect-[2048/400]')}
                />
              </picture>
            </a>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {banners.map((b, i) => (
          <button
            key={b.escritorio}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={`Ver ${b.alt}`}
            aria-current={i === actual}
            className={cn('relative h-1.5 overflow-hidden rounded-full bg-zinc-200 transition-all duration-500', i === actual ? 'w-12' : 'w-4 hover:bg-zinc-300')}
          >
            {i === actual && (
              <span
                key={`${actual}-${pausado}`}
                className="absolute inset-y-0 left-0 rounded-full bg-marca-500"
                style={{ animation: pausado ? 'none' : `progreso-banner ${DURACION}ms linear forwards`, width: pausado ? '100%' : undefined }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
