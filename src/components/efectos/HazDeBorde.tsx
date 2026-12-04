import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

/** Un haz de luz que recorre el borde de una tarjeta, como la luz en una fibra (patrón Magic UI "Border Beam"). */
export function HazDeBorde({ className, duracion = 8, tamano = 180, retraso = 0 }: { className?: string; duracion?: number; tamano?: number; retraso?: number }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]',
        className,
      )}
    >
      <div
        className="absolute aspect-square bg-gradient-to-l from-celeste via-marca-500 to-transparent [animation:haz_var(--d)_linear_infinite] [animation-delay:var(--r)] [offset-anchor:90%_50%] [offset-path:rect(0_auto_auto_0_round_var(--t))]"
        style={{ width: tamano, '--d': `${duracion}s`, '--r': `-${retraso}s`, '--t': `${tamano}px` } as CSSProperties}
      />
    </div>
  )
}
