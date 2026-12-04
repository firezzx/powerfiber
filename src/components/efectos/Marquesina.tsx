import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Cinta que se desplaza sin fin (patrón Magic UI). Se frena al pasar el mouse. Solo CSS: no suma JavaScript. */
export function Marquesina({
  children,
  className,
  duracion = 40,
  repetir = 4,
  invertir = false,
}: {
  children: ReactNode
  className?: string
  duracion?: number
  repetir?: number
  invertir?: boolean
}) {
  return (
    <div
      className={cn(
        'group/marquesina flex overflow-hidden [--hueco:2.5rem] [gap:var(--hueco)] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
      style={{ '--duracion': `${duracion}s` } as CSSProperties}
    >
      {Array.from({ length: repetir }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            'flex shrink-0 animate-marquee items-center justify-around [gap:var(--hueco)] group-hover/marquesina:[animation-play-state:paused]',
            invertir && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
