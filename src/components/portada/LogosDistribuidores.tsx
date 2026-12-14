import { cn } from '@/lib/utils'
import { Marquesina } from '../efectos/Marquesina'

/**
 * Logos que tienen una versión blanca propia para la cinta oscura. El resto se pasa a blanco con un filtro, que a
 * logos con letras blancas dentro de una forma de color los deja como una mancha.
 */
const VERSION_BLANCA: Record<string, string> = {
  '/img/distribuidores/fenbel.webp': '/img/distribuidores/fenbel-blanco.webp',
}

/** Ancho fijo de cada logo y hueco entre ellos (4rem): con medidas fijas la cinta no depende de que carguen las imágenes. */
const ANCHO_LOGO = 150
const HUECO = 64

/**
 * Cinta con los logos de los distribuidores oficiales.
 * Cada logo va en una caja de tamaño fijo y se carga enseguida: si la cinta se midiera antes de que carguen las
 * imágenes, la animación arrancaría lenta (calculada con un ancho casi nulo) y las copias de afuera quedarían vacías.
 */
export function LogosDistribuidores({ logos, oscuro, className }: { logos: { src: string; nombre: string }[]; oscuro?: boolean; className?: string }) {
  if (logos.length < 3) return null
  // Copias suficientes para cubrir una pantalla ancha (2560 px) sin que aparezca un hueco al final.
  const repetir = Math.max(2, Math.ceil(2560 / (logos.length * (ANCHO_LOGO + HUECO))) + 1)
  return (
    <Marquesina duracion={45} repetir={repetir} className={cn('[--hueco:4rem]', className)}>
      {logos.map((l) => {
        const blanco = oscuro ? VERSION_BLANCA[l.src] : undefined
        return (
          <span key={l.nombre} className="flex h-9 shrink-0 items-center justify-center sm:h-10" style={{ width: ANCHO_LOGO }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={blanco ?? l.src}
              alt={l.nombre}
              decoding="async"
              className={cn(
                'max-h-full max-w-full object-contain transition duration-300',
                oscuro
                  ? cn('opacity-60 hover:opacity-100', !blanco && 'brightness-0 invert')
                  : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0',
              )}
            />
          </span>
        )
      })}
    </Marquesina>
  )
}
