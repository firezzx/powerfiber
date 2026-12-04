import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icono } from '@/components/Icono'
import type { CodigoPais } from '@/lib/paises'

/** Franja de título de las páginas internas, con migas de pan. */
export function Cabecera({
  pais,
  titulo,
  bajada,
  migas = [],
}: {
  pais: CodigoPais
  titulo: ReactNode
  bajada?: ReactNode
  migas?: { texto: string; href?: string }[]
}) {
  return (
    <div className="relative isolate overflow-hidden border-b border-zinc-100 bg-gradient-to-b from-marca-50/70 to-white">
      <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -top-24 right-0 -z-10 h-64 w-[40rem] rounded-full bg-marca-300/20 blur-3xl" />
      <div className="contenedor py-10 sm:py-14">
        <nav aria-label="Ruta" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
          <Link href={`/${pais}`} className="hover:text-marca-600">Inicio</Link>
          {migas.map((m) => (
            <span key={m.texto} className="flex items-center gap-1.5">
              <Icono nombre="derecha" tamano={14} className="text-zinc-300" />
              {m.href ? (
                <Link href={m.href} className="capitalize hover:text-marca-600">{m.texto.toLowerCase()}</Link>
              ) : (
                <span className="text-grafito capitalize">{m.texto.toLowerCase()}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="text-3xl font-semibold sm:text-5xl">{titulo}</h1>
        {bajada && <p className="mt-3 max-w-2xl text-lg text-zinc-500">{bajada}</p>}
      </div>
    </div>
  )
}
