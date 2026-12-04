import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Botón del sitio (patrón shadcn/ui). Con `asChild` se aplica el estilo a un link. */
export const estiloBoton = cva(
  'group/boton relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-marca-500/30 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variante: {
        primario:
          'bg-marca-500 text-white shadow-[0_8px_24px_-8px_rgb(0_152_218/60%)] hover:bg-marca-600 hover:shadow-[0_12px_32px_-8px_rgb(0_152_218/70%)]',
        oscuro: 'bg-grafito text-white hover:bg-grafito-900',
        borde: 'border border-zinc-200 bg-white text-grafito hover:border-marca-300 hover:bg-marca-50 hover:text-marca-700',
        vidrio: 'border border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-white/30 hover:bg-white/15',
        whatsapp:
          'bg-whatsapp text-white shadow-[0_8px_24px_-8px_rgb(31_168_85/60%)] hover:bg-whatsapp-oscuro',
        fantasma: 'text-grafito hover:bg-zinc-100',
      },
      tamano: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-[15px]',
        lg: 'h-13 px-7 text-base',
        icono: 'size-10',
      },
    },
    defaultVariants: { variante: 'primario', tamano: 'md' },
  },
)

export function Boton({
  className,
  variante,
  tamano,
  asChild = false,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof estiloBoton> & { asChild?: boolean }) {
  const Componente = asChild ? Slot.Root : 'button'
  return <Componente className={cn(estiloBoton({ variante, tamano }), className)} {...props} />
}
