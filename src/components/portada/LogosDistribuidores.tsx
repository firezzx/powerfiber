import { cn } from '@/lib/utils'
import { Marquesina } from '../efectos/Marquesina'

/**
 * Logos que tienen una versión blanca propia para la cinta oscura. El resto se pasa a blanco con un filtro, que a
 * logos con letras blancas dentro de una forma de color los deja como una mancha.
 */
// Ej.: '/img/distribuidores/fenbel.webp': '/img/distribuidores/fenbel-blanco.webp'
const VERSION_BLANCA: Record<string, string> = {}

/** Cinta con los logos de los distribuidores oficiales. */
export function LogosDistribuidores({ logos, oscuro, className }: { logos: { src: string; nombre: string }[]; oscuro?: boolean; className?: string }) {
  if (logos.length < 3) return null
  return (
    <Marquesina duracion={45} repetir={2} className={cn('[--hueco:4rem]', className)}>
      {logos.map((l) => {
        const blanco = oscuro ? VERSION_BLANCA[l.src] : undefined
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={l.nombre}
            src={blanco ?? l.src}
            alt={l.nombre}
            loading="lazy"
            className={cn(
              'h-9 w-auto max-w-[150px] shrink-0 object-contain transition duration-300 sm:h-10',
              oscuro
                ? cn('opacity-60 hover:opacity-100', !blanco && 'brightness-0 invert')
                : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0',
            )}
          />
        )
      })}
    </Marquesina>
  )
}
