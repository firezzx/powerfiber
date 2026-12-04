'use client'

import Link from 'next/link'
import { Dialog } from 'radix-ui'
import { useEffect, useState } from 'react'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'
import { Boton } from './ui/boton'

type Datos = {
  slug: string
  nombre: string
  modelo: string
  marca?: string
  categoria?: string
  disponible: boolean
  descripcion?: string
  imagenes: { src: string; srcSet?: string; miniatura: string; alt: string }[]
  especificaciones: { nombre: string; valor: string }[]
  datasheetUrl?: string
}

const cache = new Map<string, Promise<Datos>>()
export function precargarVista(pais: CodigoPais, slug: string) {
  const clave = `${pais}/${slug}`
  if (!cache.has(clave)) {
    const p = fetch(`/${pais}/vista/${slug}`).then((r) => {
      if (!r.ok) throw new Error('No se pudo cargar')
      return r.json() as Promise<Datos>
    })
    p.catch(() => cache.delete(clave))
    cache.set(clave, p)
  }
  return cache.get(clave)!
}

/** Vista rápida de un producto, sin salir del catálogo. */
export function VistaRapida({ pais, slug, alCerrar, whatsapp }: { pais: CodigoPais; slug: string | null; alCerrar: () => void; whatsapp?: string }) {
  const [datos, setDatos] = useState<Datos | null>(null)
  const [imagen, setImagen] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!slug) return
    let vigente = true
    precargarVista(pais, slug)
      .then((d) => {
        if (vigente) {
          setDatos(d)
          setImagen(0)
          setError(false)
        }
      })
      .catch(() => vigente && setError(true))
    return () => {
      vigente = false
    }
  }, [pais, slug])

  const d = datos?.slug === slug ? datos : null
  const wa = whatsapp && d ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola, quiero cotizar el producto ${d.modelo} (${d.nombre}).`)}` : undefined

  return (
    <Dialog.Root open={!!slug} onOpenChange={(abierto) => !abierto && alCerrar()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-grafito-950/50 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-x-3 bottom-3 z-50 max-h-[88dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-bottom-4 sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[min(960px,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2">
          <Dialog.Title className="sr-only">{d?.nombre ?? 'Producto'}</Dialog.Title>
          <Dialog.Description className="sr-only">Vista rápida del producto</Dialog.Description>
          <Dialog.Close aria-label="Cerrar" className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-zinc-100 text-grafito transition hover:bg-zinc-200">
            <Icono nombre="no" tamano={18} />
          </Dialog.Close>
          {error ? (
            <p className="p-16 text-center text-zinc-500">No se pudo cargar el producto. Probá de nuevo.</p>
          ) : !d ? (
            <div className="grid animate-pulse gap-6 p-6 sm:grid-cols-2 sm:p-8">
              <div className="aspect-square rounded-2xl bg-zinc-100" />
              <div className="space-y-4 pt-4">
                <div className="h-3 w-24 rounded bg-zinc-100" />
                <div className="h-7 w-3/4 rounded bg-zinc-100" />
                <div className="h-4 w-1/3 rounded bg-zinc-100" />
                <div className="h-32 rounded-2xl bg-zinc-100" />
              </div>
            </div>
          ) : (
            <div className="grid gap-6 p-4 sm:grid-cols-2 sm:gap-8 sm:p-8">
              <div>
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-100 bg-white">
                  {d.imagenes[imagen] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={d.imagenes[imagen].src} src={d.imagenes[imagen].src} srcSet={d.imagenes[imagen].srcSet} sizes="480px" alt={d.imagenes[imagen].alt || d.nombre} className="size-full animate-in object-contain p-6 fade-in-0 zoom-in-95" />
                  ) : (
                    <span className="flex size-full items-center justify-center text-zinc-300"><Icono nombre="cajas" tamano={48} /></span>
                  )}
                </div>
                {d.imagenes.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto sin-scrollbar">
                    {d.imagenes.map((m, i) => (
                      <button
                        key={m.src}
                        type="button"
                        onClick={() => setImagen(i)}
                        aria-label={`Imagen ${i + 1}`}
                        className={cn('size-16 shrink-0 rounded-xl border-2 bg-white p-1 transition', i === imagen ? 'border-marca-500' : 'border-zinc-100 opacity-70 hover:opacity-100')}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.miniatura} alt="" className="size-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col sm:pt-6">
                <p className="text-[11px] font-semibold tracking-wider text-marca-600 uppercase">
                  {[d.marca, d.categoria].filter(Boolean).join(' · ')}
                </p>
                <h2 className="mt-2 pr-10 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{d.nombre}</h2>
                <p className="mt-2 font-mono text-sm text-zinc-500">{d.modelo}</p>
                {d.descripcion && <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-zinc-600">{d.descripcion}</p>}
                {d.especificaciones.length > 0 && (
                  <dl className="mt-5 divide-y divide-zinc-100 rounded-2xl border border-zinc-100 text-sm">
                    {d.especificaciones.slice(0, 5).map((s) => (
                      <div key={s.nombre} className="flex justify-between gap-4 px-4 py-2.5">
                        <dt className="text-zinc-500">{s.nombre}</dt>
                        <dd className="text-right font-medium">{s.valor}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-6 flex flex-col gap-2 sm:mt-auto sm:pt-6">
                  <Boton asChild tamano="lg">
                    <Link href={`/${pais}/producto/${d.slug}`}>
                      Ver ficha completa <Icono nombre="flecha" tamano={18} />
                    </Link>
                  </Boton>
                  <div className="grid grid-cols-2 gap-2">
                    {wa && d.disponible && (
                      <Boton asChild variante="whatsapp">
                        <a href={wa} target="_blank" rel="noopener"><Icono nombre="whatsapp" tamano={18} /> Cotizar</a>
                      </Boton>
                    )}
                    {d.datasheetUrl && (
                      <Boton asChild variante="borde" className={cn(!(wa && d.disponible) && 'col-span-2')}>
                        <a href={d.datasheetUrl} target="_blank" rel="noopener"><Icono nombre="descarga" tamano={18} /> Datasheet</a>
                      </Boton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
