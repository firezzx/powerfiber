'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

/** Un marco que empieza inclinado hacia atrás y se endereza a medida que se baja (efecto de presentación de producto). */
export function MarcoScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotar = useTransform(scrollYProgress, [0, 1], [28, 0])
  const escala = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const subir = useTransform(scrollYProgress, [0, 1], [60, 0])
  const brillo = useTransform(scrollYProgress, [0, 1], [0.25, 0.6])
  return (
    <div ref={ref} className="relative [perspective:1400px]">
      <motion.div aria-hidden style={{ opacity: brillo }} className="absolute inset-x-[8%] -top-10 bottom-10 -z-10 rounded-[3rem] bg-marca-500 blur-[90px]" />
      <motion.div
        style={{ rotateX: rotar, scale: escala, y: subir }}
        className="origin-[50%_0%] rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-[0_60px_120px_-30px_rgb(0_0_0/70%)] backdrop-blur sm:rounded-[2.25rem] sm:p-3"
      >
        <div className="overflow-hidden rounded-[1.25rem] bg-zinc-100 sm:rounded-[1.75rem]">{children}</div>
      </motion.div>
    </div>
  )
}
