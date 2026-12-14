'use client'

import { useEffect, useRef, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Video decorativo, sin sonido y en bucle. Solo se descarga y reproduce cuando está en pantalla; en
 * celulares, con conexión lenta, "ahorro de datos" o "reducir movimiento" se queda en la imagen fija. Con `alPasar`,
 * además, solo corre mientras el mouse está encima del elemento que lo contiene (marcado con data-video-hover).
 */
export function VideoFondo({ src, poster, className, alPasar = false, ...props }: ComponentProps<'video'> & { src: string; poster: string; alPasar?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const conexion = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    // En celulares, con conexión lenta, "ahorro de datos" o "reducir movimiento" queda la imagen fija: el video pesa más
    // de 1 MB y es solo decorativo.
    if (
      conexion?.saveData ||
      /(^|-)(2g|3g)$/.test(conexion?.effectiveType ?? '') ||
      window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)').matches
    )
      return

    let visible = false
    let encima = !alPasar || !window.matchMedia('(hover: hover)').matches
    const actualizar = () => {
      if (visible && encima) {
        if (!video.src) video.src = src
        video.play().catch(() => {})
      } else video.pause()
    }
    const observador = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      actualizar()
    }, { rootMargin: '200px' })
    observador.observe(video)

    const contenedor = alPasar ? (video.closest('[data-video-hover]') as HTMLElement | null) : null
    const entrar = () => {
      encima = true
      actualizar()
    }
    const salir = () => {
      encima = false
      actualizar()
    }
    if (contenedor && !encima) {
      contenedor.addEventListener('mouseenter', entrar)
      contenedor.addEventListener('mouseleave', salir)
    }
    return () => {
      observador.disconnect()
      contenedor?.removeEventListener('mouseenter', entrar)
      contenedor?.removeEventListener('mouseleave', salir)
    }
  }, [src, alPasar])

  return <video ref={ref} aria-hidden poster={poster} muted loop playsInline preload="none" className={cn('object-cover', className)} {...props} />
}
