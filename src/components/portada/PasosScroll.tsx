'use client'

import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import { Icono, type NombreIcono } from '../Icono'
import { CLASE_POWER } from '@/lib/power'
import { cn } from '@/lib/utils'

export type Paso = { icono: NombreIcono; titulo: string; texto: string; detalle: string }

/**
 * Sección narrativa: el título queda fijo a la izquierda y los pasos se van encendiendo a medida que se baja,
 * con una línea de progreso como una señal recorriendo la fibra.
 */
export function PasosScroll({
  titulo,
  bajada,
  pasos,
  imagen,
}: {
  titulo: string
  bajada: string
  pasos: Paso[]
  imagen?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] })
  const [activo, setActivo] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setActivo(Math.min(pasos.length - 1, Math.floor(v * pasos.length))),
  )

  return (
    <div ref={ref} className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="font-mono text-xs tracking-[0.2em] text-marca-600 uppercase">
          Por qué <span className={CLASE_POWER}>POWER</span>
        </p>
        <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
          {titulo}
        </h2>
        <p className="mt-5 max-w-md text-lg text-zinc-500">{bajada}</p>
        <div className="mt-10 hidden items-center gap-3 lg:flex">
          {pasos.map((p, i) => (
            <span
              key={p.titulo}
              className={cn(
                'h-1 rounded-full transition-all duration-500',
                i === activo
                  ? 'w-12 bg-marca-500'
                  : i < activo
                    ? 'w-6 bg-marca-200'
                    : 'w-6 bg-zinc-200',
              )}
            />
          ))}
          <span className="ml-2 font-mono text-sm text-zinc-400">
            0{activo + 1} / 0{pasos.length}
          </span>
        </div>
        {imagen && (
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[2rem] lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagen}
              alt="Equipo de POWERFIBER presentando productos"
              loading="lazy"
              className="size-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-grafito-950/50 to-transparent"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-lg backdrop-blur">
              <span className="flex size-7 items-center justify-center rounded-full bg-marca-500 text-white">
                <Icono nombre={pasos[activo].icono} tamano={14} />
              </span>
              {pasos[activo].titulo}
            </div>
          </div>
        )}
      </div>
      <div className="relative">
        <div aria-hidden className="absolute top-2 bottom-2 left-[27px] w-px bg-zinc-200" />
        <motion.div
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-2 bottom-2 left-[27px] w-px origin-top bg-gradient-to-b from-celeste via-marca-500 to-marca-600"
        />
        <ol className="space-y-6">
          {pasos.map((p, i) => {
            const encendido = i <= activo
            return (
              <li key={p.titulo} className="relative pl-20" data-anima-icono>
                <span
                  className={cn(
                    'absolute top-0 left-0 flex size-14 items-center justify-center rounded-2xl border transition-all duration-500',
                    encendido
                      ? 'border-marca-500 bg-marca-500 text-white shadow-brillo'
                      : 'border-zinc-200 bg-white text-zinc-400',
                  )}
                >
                  <Icono nombre={p.icono} tamano={24} alAparecer />
                </span>
                <div
                  className={cn(
                    'rounded-3xl border p-6 transition-all duration-500 sm:p-8',
                    i === activo
                      ? 'border-marca-200 bg-white shadow-tarjeta-hover'
                      : 'border-transparent bg-zinc-50/80',
                  )}
                >
                  <p className="font-mono text-xs text-zinc-400">0{i + 1}</p>
                  <h3 className="mt-2 font-sans text-xl font-semibold sm:text-2xl">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-500">{p.texto}</p>
                  <div
                    className={cn(
                      'mt-4 inline-flex items-center gap-2 text-sm font-medium transition-colors',
                      encendido ? 'text-marca-600' : 'text-zinc-400',
                    )}
                  >
                    <Icono nombre="listo" tamano={16} /> {p.detalle}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
