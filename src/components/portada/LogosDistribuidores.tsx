import { cn } from '@/lib/utils'
import { Marquesina } from '../efectos/Marquesina'

/** Cinta con los logos de los distribuidores oficiales. */
export function LogosDistribuidores({ logos, oscuro, className }: { logos: { src: string; nombre: string }[]; oscuro?: boolean; className?: string }) {
  if (logos.length < 3) return null
  return (
    <Marquesina duracion={45} repetir={2} className={cn('[--hueco:4rem]', className)}>
      {logos.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={l.nombre}
          src={l.src}
          alt={l.nombre}
          loading="lazy"
          className={cn(
            'h-9 w-auto max-w-[150px] shrink-0 object-contain transition duration-300 sm:h-10',
            oscuro ? 'opacity-60 brightness-0 invert hover:opacity-100' : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0',
          )}
        />
      ))}
    </Marquesina>
  )
}
