'use client'

import { motion } from 'motion/react'
import { esPower } from '@/lib/power'
import { cn } from '@/lib/utils'

/** La palabra POWER (y POWERFIBER, POWERLAN, POWERCAM) va con la tipografía de la marca. */

/**
 * Título que aparece palabra por palabra, con desenfoque. Las palabras marcadas con `resaltar` llevan el degradé
 * y la palabra POWER va con la tipografía de la marca.
 */
export function TextoRevelado({
  texto,
  resaltar = [],
  className,
  retraso = 0,
  enVista = false,
}: {
  texto: string
  resaltar?: string[]
  className?: string
  retraso?: number
  enVista?: boolean
}) {
  const palabras = texto.split(/\s+/)
  const disparo = enVista
    ? { whileInView: 'visible', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { animate: 'visible' }
  return (
    <motion.span
      initial="oculto"
      {...disparo}
      transition={{ staggerChildren: 0.07, delayChildren: retraso }}
      className={cn('inline', className)}
      aria-label={texto}
    >
      {palabras.map((p, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn('inline-block', resaltar.includes(p) && 'texto-degrade-animado', esPower(p) && 'font-power text-[0.92em] tracking-[0.02em]')}
            variants={{
              oculto: { y: '100%', opacity: 0, filter: 'blur(8px)' },
              visible: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {p}
          </motion.span>
          {i < palabras.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}
