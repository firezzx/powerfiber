'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/** Clases de un link de la barra, según el fondo y si es la sección actual. */
export const claseEnlace = (oscuro: boolean, activo: boolean) =>
  cn(
    'relative inline-flex h-9 items-center gap-1 rounded-xl px-3.5 text-[14.5px] font-medium transition-colors duration-300 outline-none',
    oscuro
      ? activo
        ? 'text-white'
        : 'text-white/65 hover:text-white'
      : activo
        ? 'text-grafito'
        : 'text-zinc-500 hover:text-grafito',
  )

/** Fondo que se desliza al link que tiene el mouse encima. */
export function Resaltado({ oscuro }: { oscuro: boolean }) {
  return (
    <motion.span
      layoutId="nav-resaltado"
      className={cn('absolute inset-0 rounded-xl', oscuro ? 'bg-white/10' : 'bg-zinc-100')}
      transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
    />
  )
}

/** Punto azul debajo del link de la sección actual. */
export function PuntoActivo() {
  return <span aria-hidden className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marca-500 shadow-[0_0_8px_rgb(0_152_218)]" />
}
