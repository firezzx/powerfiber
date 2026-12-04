'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { miniatura, TEMAS, type Tema, type Video } from '@/lib/capacitacion'
import { cn } from '@/lib/utils'
import { Icono } from '../Icono'

/** Reproductor de YouTube en un diálogo (sin cookies hasta que se reproduce). */
function Reproductor({ video, alCerrar }: { video: Video | null; alCerrar: () => void }) {
  return (
    <Dialog.Root open={!!video} onOpenChange={(a) => !a && alCerrar()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-grafito-950/85 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-x-3 top-1/2 z-50 mx-auto max-w-5xl -translate-y-1/2 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          <Dialog.Title className="mb-3 pr-14 text-lg font-medium text-white sm:text-xl">{video?.titulo}</Dialog.Title>
          <Dialog.Description className="sr-only">Video de capacitación de POWERFIBER</Dialog.Description>
          <div className="aspect-video overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/10">
            {video && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full"
              />
            )}
          </div>
          <Dialog.Close aria-label="Cerrar" className="absolute -top-1 right-0 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
            <Icono nombre="no" tamano={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Tarjeta({ v, alElegir, grande, oscuro }: { v: Video; alElegir: (v: Video) => void; grande?: boolean; oscuro?: boolean }) {
  return (
    <button type="button" onClick={() => alElegir(v)} className="group block w-full text-left">
      <span className={cn('relative block overflow-hidden rounded-3xl bg-zinc-900', grande ? 'aspect-video' : 'aspect-video')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={miniatura(v.id)} alt="" loading="lazy" className="size-full object-cover transition duration-700 ease-out group-hover:scale-105" />
        <span aria-hidden className="absolute inset-0 bg-grafito-950/10 transition group-hover:bg-grafito-950/30" />
        <span
          className={cn(
            'absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-marca-600 shadow-xl backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-marca-500 group-hover:text-white',
            grande ? 'size-20' : 'size-14',
          )}
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s] group-hover:bg-marca-400/40" />
          <Icono nombre="reproducir" tamano={grande ? 30 : 22} className="relative translate-x-0.5" />
        </span>
        <span className="absolute top-3 left-3 rounded-full bg-grafito-950/70 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">{TEMAS[v.tema]}</span>
      </span>
      <span className={cn('mt-3 line-clamp-2 block font-medium transition group-hover:text-marca-500', grande ? 'text-xl sm:text-2xl' : 'text-[15px] leading-snug', oscuro ? 'text-white' : 'text-grafito')}>
        {v.titulo}
      </span>
    </button>
  )
}

/** Bloque de la portada: un video grande y una lista al costado. */
export function VideosDestacados({ videos }: { videos: Video[] }) {
  const [abierto, setAbierto] = useState<Video | null>(null)
  const [principal, ...resto] = videos
  if (!principal) return null
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
        <Tarjeta v={principal} alElegir={setAbierto} grande oscuro />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-3">
          {resto.slice(0, 4).map((v) => (
            <li key={v.id}>
              <button type="button" onClick={() => setAbierto(v)} className="group flex w-full items-center gap-4 rounded-2xl p-2 text-left transition hover:bg-white/5" data-anima-icono>
                <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl bg-zinc-900 sm:w-40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={miniatura(v.id)} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center bg-grafito-950/20 text-white opacity-0 transition group-hover:opacity-100">
                    <Icono nombre="reproducir" tamano={22} />
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="font-mono text-[11px] tracking-wider text-marca-300 uppercase">{TEMAS[v.tema]}</span>
                  <span className="mt-1 line-clamp-2 block text-[15px] leading-snug font-medium text-white/90 group-hover:text-white">{v.titulo}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Reproductor video={abierto} alCerrar={() => setAbierto(null)} />
    </>
  )
}

/** Grilla de videos con filtro por tema. */
export function GrillaVideos({ videos, filtros = true, columnas = 3 }: { videos: Video[]; filtros?: boolean; columnas?: 2 | 3 }) {
  const [abierto, setAbierto] = useState<Video | null>(null)
  const [tema, setTema] = useState<Tema | null>(null)
  const lista = tema ? videos.filter((v) => v.tema === tema) : videos
  const temas = (Object.keys(TEMAS) as Tema[]).filter((t) => videos.some((v) => v.tema === t))
  return (
    <>
      {filtros && (
        <div className="sin-scrollbar -mx-4 mb-8 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por tema">
          {[null, ...temas].map((t) => {
            const activo = tema === t
            return (
              <button
                key={t ?? 'todos'}
                type="button"
                onClick={() => setTema(t)}
                aria-pressed={activo}
                className={cn(
                  'relative h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors',
                  activo ? 'border-transparent text-white' : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-grafito',
                )}
              >
                {activo && <motion.span layoutId="tema-activo" className="absolute inset-0 rounded-full bg-grafito" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />}
                <span className="relative">
                  {t ? TEMAS[t] : 'Todos'} <span className={cn('ml-1 text-xs', activo ? 'text-white/60' : 'text-zinc-400')}>{t ? videos.filter((v) => v.tema === t).length : videos.length}</span>
                </span>
              </button>
            )
          })}
        </div>
      )}
      <motion.ul layout className={cn('grid gap-x-6 gap-y-10 sm:grid-cols-2', columnas === 3 && 'lg:grid-cols-3')}>
        <AnimatePresence mode="popLayout" initial={false}>
          {lista.map((v) => (
            <motion.li key={v.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <Tarjeta v={v} alElegir={setAbierto} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <Reproductor video={abierto} alCerrar={() => setAbierto(null)} />
    </>
  )
}
