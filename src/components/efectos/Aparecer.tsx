'use client'

import { motion, type HTMLMotionProps } from 'motion/react'

/** Aparece con un desenfoque suave al entrar en pantalla (patrón Magic UI "Blur Fade"). */
export function Aparecer({
  retraso = 0,
  desplazamiento = 16,
  ...props
}: HTMLMotionProps<'div'> & { retraso?: number; desplazamiento?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: desplazamiento, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay: retraso, ease: [0.21, 0.47, 0.32, 0.98] }}
      {...props}
    />
  )
}
