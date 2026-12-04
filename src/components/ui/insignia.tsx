import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export const estiloInsignia = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap',
  {
    variants: {
      variante: {
        marca: 'bg-marca-50 text-marca-700 ring-1 ring-marca-500/15 ring-inset',
        nuevo: 'bg-gradient-to-r from-marca-500 to-celeste text-white shadow-sm',
        neutra: 'bg-zinc-100 text-zinc-600',
        si: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15 ring-inset',
        no: 'bg-zinc-100 text-zinc-500 ring-1 ring-zinc-500/10 ring-inset',
        vidrio: 'border border-white/15 bg-white/10 text-white backdrop-blur',
      },
    },
    defaultVariants: { variante: 'marca' },
  },
)

export function Insignia({ className, variante, ...props }: ComponentProps<'span'> & VariantProps<typeof estiloInsignia>) {
  return <span className={cn(estiloInsignia({ variante }), className)} {...props} />
}
