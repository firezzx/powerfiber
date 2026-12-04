'use client'

import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { ComponentProps, MouseEvent } from 'react'
import { cn } from '@/lib/utils'

/** Tarjeta con una luz suave que sigue al mouse (patrón Magic UI "Magic Card"). */
export function TarjetaFoco({ className, children, color = 'rgb(0 152 218 / 14%)', ...props }: ComponentProps<'div'> & { color?: string }) {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const fondo = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, ${color}, transparent 70%)`

  function mover(e: MouseEvent<HTMLDivElement>) {
    const caja = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - caja.left)
    y.set(e.clientY - caja.top)
  }

  return (
    <div
      onMouseMove={mover}
      onMouseLeave={() => {
        x.set(-400)
        y.set(-400)
      }}
      className={cn('group/foco relative overflow-hidden', className)}
      {...props}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/foco:opacity-100" style={{ background: fondo }} />
      {children}
    </div>
  )
}
