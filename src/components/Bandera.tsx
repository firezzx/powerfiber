import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'

/**
 * Bandera del país en SVG. Los emojis de banderas no se ven en Windows (muestran "AR", "PE"...), por eso se dibujan.
 * Proporción 3:2, simplificadas para tamaños chicos.
 */
export function Bandera({ pais, className }: { pais: CodigoPais; className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden
      className={cn('inline-block h-[0.85em] w-auto shrink-0 rounded-[2px] ring-1 ring-black/10', className)}
    >
      {pais === 'ar' && (
        <>
          <rect width="30" height="20" fill="#74ACDF" />
          <rect y="6.67" width="30" height="6.67" fill="#fff" />
          <circle cx="15" cy="10" r="2.2" fill="#F6B40E" />
        </>
      )}
      {pais === 'pe' && (
        <>
          <rect width="30" height="20" fill="#D91023" />
          <rect x="10" width="10" height="20" fill="#fff" />
        </>
      )}
      {pais === 'ec' && (
        <>
          <rect width="30" height="20" fill="#FFDD00" />
          <rect y="10" width="30" height="5" fill="#034EA2" />
          <rect y="15" width="30" height="5" fill="#ED1C24" />
          <ellipse cx="15" cy="10" rx="2.4" ry="3" fill="#7C5A2B" />
        </>
      )}
    </svg>
  )
}
