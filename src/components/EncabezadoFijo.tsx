'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Encabezado que queda fijo arriba; al bajar se vuelve translúcido con desenfoque y una sombra suave. */
export function EncabezadoFijo({ children }: { children: ReactNode }) {
  const [bajo, setBajo] = useState(false)
  useEffect(() => {
    const revisar = () => setBajo(window.scrollY > 8)
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])
  return (
    <div
      className={cn(
        'sticky top-0 z-40 border-b transition-all duration-300',
        bajo
          ? 'border-zinc-200/70 bg-white/75 shadow-[0_8px_30px_-12px_rgb(40_40_41/18%)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-transparent bg-white',
      )}
    >
      {children}
    </div>
  )
}
