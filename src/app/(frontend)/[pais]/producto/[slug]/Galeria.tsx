'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { Dialog } from 'radix-ui'
import { useCallback, useEffect, useState, type PointerEvent } from 'react'
import { Icono } from '@/components/Icono'
import type { ImagenVista as Imagen } from '@/lib/producto'
import { cn } from '@/lib/utils'

/** Galería del producto: se desliza con el dedo, tiene miniaturas y se amplía a pantalla completa. */
export function Galeria({ imagenes, nombre }: { imagenes: Imagen[]; nombre: string }) {
  const [ref, api] = useEmblaCarousel({ loop: imagenes.length > 1 })
  const [actual, setActual] = useState(0)
  const [ampliada, setAmpliada] = useState(false)
  // Lupa: en computadoras, al pasar el mouse la imagen se acerca siguiendo el cursor.
  const [lupa, setLupa] = useState<{ x: number; y: number } | null>(null)

  function moverLupa(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    setLupa({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  const alCambiar = useCallback(() => api && setActual(api.selectedScrollSnap()), [api])
  useEffect(() => {
    if (!api) return
    api.on('select', alCambiar)
    return () => {
      api.off('select', alCambiar)
    }
  }, [api, alCambiar])

  if (!imagenes.length) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-4xl border border-zinc-200 bg-zinc-50 text-zinc-300">
        <Icono nombre="cajas" tamano={56} />
      </div>
    )
  }

  const flecha =
    'absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-grafito opacity-0 shadow-sm backdrop-blur transition group-hover/galeria:opacity-100 hover:text-marca-600 sm:flex'

  return (
    <div className="flex flex-col gap-4">
      <div className="group/galeria relative overflow-hidden rounded-4xl border border-zinc-200/80 bg-white">
        <div ref={ref} className="overflow-hidden">
          <div className="flex touch-pan-y">
            {imagenes.map((img, i) => (
              <div
                key={img.src}
                className="min-w-0 shrink-0 grow-0 basis-full cursor-zoom-in overflow-hidden"
                onPointerMove={moverLupa}
                onPointerLeave={() => setLupa(null)}
                onPointerDown={() => setLupa(null)}
                onDoubleClick={() => setAmpliada(true)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  alt={img.alt || nombre}
                  width={1200}
                  height={1200}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="aspect-square w-full object-contain p-8 mix-blend-multiply transition-transform duration-300 ease-out sm:p-12"
                  style={lupa && i === actual ? { transform: 'scale(2)', transformOrigin: `${lupa.x}% ${lupa.y}%` } : undefined}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
        {imagenes.length > 1 && (
          <>
            <button type="button" className={cn(flecha, 'left-4')} onClick={() => api?.scrollPrev()} aria-label="Imagen anterior">
              <Icono nombre="izquierda" tamano={20} />
            </button>
            <button type="button" className={cn(flecha, 'right-4')} onClick={() => api?.scrollNext()} aria-label="Imagen siguiente">
              <Icono nombre="derecha" tamano={20} />
            </button>
            <span className="absolute bottom-4 left-4 rounded-full bg-grafito/80 px-2.5 py-1 font-mono text-xs text-white backdrop-blur">
              {actual + 1} / {imagenes.length}
            </span>
          </>
        )}
        <Dialog.Root open={ampliada} onOpenChange={setAmpliada}>
          <Dialog.Trigger
            className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-grafito shadow-sm backdrop-blur transition hover:text-marca-600"
            aria-label="Ver imagen en grande"
          >
            <Icono nombre="ampliar" tamano={18} />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-grafito-950/90 backdrop-blur data-[state=open]:animate-in data-[state=open]:fade-in-0" />
            <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0">
              <Dialog.Title className="sr-only">{nombre}</Dialog.Title>
              <Dialog.Description className="sr-only">Imagen ampliada del producto</Dialog.Description>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagenes[actual].src}
                srcSet={imagenes[actual].srcSet}
                sizes="100vw"
                alt={imagenes[actual].alt || nombre}
                className="max-h-full max-w-full rounded-3xl bg-white object-contain p-6"
              />
              <Dialog.Close className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20" aria-label="Cerrar">
                <Icono nombre="no" tamano={22} />
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      {imagenes.length > 1 && (
        <div className="sin-scrollbar flex gap-3 overflow-x-auto">
          {imagenes.map((m, i) => (
            <button
              key={m.src}
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Ver imagen ${i + 1} de ${imagenes.length}`}
              aria-pressed={i === actual}
              className={cn(
                'size-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-white p-1.5 transition',
                i === actual ? 'border-marca-500 shadow-[0_0_0_4px_rgb(0_152_218/12%)]' : 'border-zinc-200 opacity-70 hover:opacity-100',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.miniatura} alt="" width={80} height={80} loading="lazy" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
