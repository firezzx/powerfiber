'use client'

import { useInView, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Número que cuenta hasta su valor cuando aparece en pantalla (patrón Magic UI). */
export function Contador({ valor, sufijo = '', className }: { valor: number; sufijo?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const movimiento = useMotionValue(0)
  const resorte = useSpring(movimiento, { damping: 40, stiffness: 120 })
  const visible = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  useEffect(() => {
    if (visible) movimiento.set(valor)
  }, [visible, valor, movimiento])

  useEffect(
    () =>
      resorte.on('change', (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${sufijo}`
      }),
    [resorte, sufijo],
  )

  return (
    <span ref={ref} className={className} aria-label={`${valor}${sufijo}`}>
      {valor}
      {sufijo}
    </span>
  )
}
