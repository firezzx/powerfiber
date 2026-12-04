import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Aparecer } from '../efectos/Aparecer'
import { TextoRevelado } from '../efectos/TextoRevelado'
import { Icono, type NombreIcono } from '../Icono'
import { TextoPower } from '../TextoPower'

/** Encabezado de sección: etiqueta, título que se revela palabra por palabra y bajada. */
export function TituloSeccion({
  etiqueta,
  icono,
  titulo,
  resaltar,
  bajada,
  acciones,
  oscuro,
  centrado,
  className,
}: {
  etiqueta?: string
  icono?: NombreIcono
  titulo: string
  resaltar?: string[]
  bajada?: ReactNode
  acciones?: ReactNode
  oscuro?: boolean
  centrado?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        centrado ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', centrado && 'mx-auto')}>
        {etiqueta && (
          <div
            data-anima-icono
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.18em] uppercase',
              oscuro
                ? 'border-white/15 bg-white/5 text-marca-300'
                : 'border-marca-200 bg-marca-50 text-marca-700',
            )}
          >
            {icono && <Icono nombre={icono} tamano={14} alAparecer />}
            <span>
              <TextoPower texto={etiqueta} />
            </span>
          </div>
        )}
        <h2
          className={cn(
            'mt-5 text-4xl leading-[1.04] font-semibold tracking-tight sm:text-5xl lg:text-6xl',
            oscuro && 'text-white',
          )}
        >
          <TextoRevelado texto={titulo} resaltar={resaltar} enVista />
        </h2>
        {bajada && (
          <Aparecer retraso={0.15}>
            <div
              className={cn(
                'mt-5 text-lg leading-relaxed',
                oscuro ? 'text-white/60' : 'text-zinc-500',
                centrado && 'mx-auto max-w-2xl',
              )}
            >
              {bajada}
            </div>
          </Aparecer>
        )}
      </div>
      {acciones && (
        <Aparecer retraso={0.2} className="flex shrink-0 flex-wrap gap-3">
          {acciones}
        </Aparecer>
      )}
    </div>
  )
}
