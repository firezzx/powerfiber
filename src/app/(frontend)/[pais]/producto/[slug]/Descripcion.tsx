'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Icono } from '@/components/Icono'
import { cn } from '@/lib/utils'

/** Descripción del producto: muestra las primeras líneas y, si es larga, un botón para leerla completa. */
export function Descripcion({ texto, voseo }: { texto: string; voseo: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [abierta, setAbierta] = useState(false)
  const [larga, setLarga] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (el) setLarga(el.scrollHeight > el.clientHeight + 4)
  }, [texto])

  return (
    <div>
      <div
        ref={ref}
        className={cn(
          'relative space-y-3 overflow-hidden text-[16px] leading-relaxed text-zinc-600',
          !abierta && 'max-h-[7.5rem]',
          !abierta && larga && '[mask-image:linear-gradient(to_bottom,black_55%,transparent)]',
        )}
      >
        {texto.split(/\n{2,}/).map((par, i) => (
          <p key={i}>{par}</p>
        ))}
      </div>
      {larga && (
        <button
          type="button"
          onClick={() => setAbierta((a) => !a)}
          aria-expanded={abierta}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-marca-600 hover:text-marca-700"
        >
          {abierta ? 'Ver menos' : voseo ? 'Leé la descripción completa' : 'Lee la descripción completa'}
          <Icono nombre="desplegar" tamano={15} className={cn('transition-transform', abierta && 'rotate-180')} />
        </button>
      )}
    </div>
  )
}
