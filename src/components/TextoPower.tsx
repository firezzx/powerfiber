import { Fragment } from 'react'
import { CLASE_POWER, esPower } from '@/lib/power'

/** Texto con la palabra POWER en la tipografía de la marca (para títulos sin animación). */
export function TextoPower({ texto }: { texto: string }) {
  const partes = texto.split(/(\s+)/)
  return (
    <>
      {partes.map((p, i) =>
        esPower(p) ? (
          <span key={i} className={CLASE_POWER}>
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}
