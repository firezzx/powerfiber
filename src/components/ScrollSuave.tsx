'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * Desplazamiento suave (Lenis), como en los sitios de producto modernos. Se apaga solo cuando un menú o diálogo
 * bloquea el scroll, no actúa dentro de listas con scroll propio y respeta la preferencia de reducir movimiento.
 */
export function ScrollSuave() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      anchors: { offset: -96 },
      lerp: 0.11,
      prevent: (nodo) => !!nodo.closest?.('[data-lenis-prevent], [role="dialog"], [data-vaul-drawer], [cmdk-list]'),
    })
    return () => lenis.destroy()
  }, [])
  return null
}
