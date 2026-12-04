'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { Children, useCallback, useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Icono } from '../Icono'

/** Carrusel (Embla): se desliza con el dedo, con el mouse o con las flechas. */
export function Carrusel({
  children,
  className,
  claseSlide = 'basis-[78%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4',
  titulo,
  acciones,
}: {
  children: ReactNode
  className?: string
  claseSlide?: string
  titulo?: ReactNode
  acciones?: ReactNode
}) {
  const [ref, api] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps', dragFree: false })
  const [puedeAtras, setPuedeAtras] = useState(false)
  const [puedeAdelante, setPuedeAdelante] = useState(false)

  const actualizar = useCallback(() => {
    if (!api) return
    setPuedeAtras(api.canScrollPrev())
    setPuedeAdelante(api.canScrollNext())
  }, [api])

  useEffect(() => {
    if (!api) return
    const inicio = requestAnimationFrame(actualizar)
    api.on('select', actualizar).on('reInit', actualizar)
    return () => {
      cancelAnimationFrame(inicio)
      api.off('select', actualizar).off('reInit', actualizar)
    }
  }, [api, actualizar])

  const flecha =
    'inline-flex size-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-grafito transition hover:border-marca-300 hover:text-marca-600 disabled:pointer-events-none disabled:opacity-35'

  return (
    <div className={className} role="region" aria-roledescription="carrusel">
      <div className="mb-8 flex items-end justify-between gap-4">
        {titulo}
        <div className="flex items-center gap-2">
          {acciones}
          <button type="button" className={flecha} onClick={() => api?.scrollPrev()} disabled={!puedeAtras} aria-label="Anterior">
            <Icono nombre="izquierda" tamano={20} />
          </button>
          <button type="button" className={flecha} onClick={() => api?.scrollNext()} disabled={!puedeAdelante} aria-label="Siguiente">
            <Icono nombre="derecha" tamano={20} />
          </button>
        </div>
      </div>
      <div ref={ref} className="-mx-4 -mb-10 overflow-hidden px-4 pt-3 pb-10 sm:-mx-8 sm:px-8 sm:[mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%-2rem),transparent)]">
        <div className="-ml-4 flex touch-pan-y">
          {Children.map(children, (hijo, i) => (
            <div key={i} className={cn('min-w-0 shrink-0 grow-0 pl-4', claseSlide)} role="group" aria-roledescription="slide">
              {hijo}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
