'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Icono } from '../Icono'

export type Pregunta = { pregunta: string; respuesta: ReactNode }

/** Preguntas frecuentes en acordeón, con apertura suave. */
export function Preguntas({ preguntas }: { preguntas: Pregunta[] }) {
  const [abierta, setAbierta] = useState<number | null>(0)
  return (
    <ul className="divide-y divide-zinc-200 border-y border-zinc-200">
      {preguntas.map((p, i) => {
        const activa = abierta === i
        return (
          <li key={p.pregunta}>
            <button
              type="button"
              onClick={() => setAbierta(activa ? null : i)}
              aria-expanded={activa}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className={cn('text-lg font-medium transition sm:text-xl', activa ? 'text-marca-600' : 'text-grafito group-hover:text-marca-600')}>{p.pregunta}</span>
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                  activa ? 'rotate-45 border-marca-500 bg-marca-500 text-white' : 'border-zinc-200 text-zinc-500 group-hover:border-marca-300',
                )}
              >
                <Icono nombre="mas" tamano={18} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {activa && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-7 text-[17px] leading-relaxed text-zinc-500">{p.respuesta}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
