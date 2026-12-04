'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'

/** Barra flotante que aparece al pasar el botón principal de cotizar y queda a mano mientras se lee la ficha. */
export function BarraCotizar({ objetivo, nombre, modelo, imagen, children }: { objetivo: string; nombre: string; modelo: string; imagen?: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = document.getElementById(objetivo)
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < 0))
    obs.observe(el)
    return () => obs.disconnect()
  }, [objetivo])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 mx-auto max-w-2xl"
        >
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-grafito-950/90 p-2 pl-2 text-white shadow-2xl shadow-grafito-950/30 backdrop-blur-xl">
            {imagen && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imagen} alt="" className="size-11 shrink-0 rounded-full bg-white object-contain p-1" />
            )}
            <div className="min-w-0 flex-1 pl-1">
              <p className="truncate text-sm font-medium">{nombre}</p>
              <p className="truncate font-mono text-xs text-white/50">{modelo}</p>
            </div>
            <div className="shrink-0 [&_a]:h-11 [&_a]:w-auto [&_a]:rounded-full [&_a]:px-5 [&_a]:text-sm">{children}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
