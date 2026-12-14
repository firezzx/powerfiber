import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { Aparecer } from '../efectos/Aparecer'
import { Icono } from '../Icono'

/** Cuántas categorías van como tarjeta; el resto queda en una fila de chips. */
const EN_TARJETA = 8

/**
 * Categorías del inicio: tarjetas blancas con la foto de un producto de la categoría (mismo estilo que las tarjetas de
 * producto) y, debajo, el resto de las categorías como chips.
 */
export function GrillaCategorias({ pais, marcas }: { pais: CodigoPais; marcas: MarcaMenu[] }) {
  const todas = marcas
    .flatMap((m) => m.categorias.map((c) => ({ ...c, marca: m.nombre })))
    .sort((a, b) => b.cantidad - a.cantidad)
  const tarjetas = todas.filter((c) => c.imagen).slice(0, EN_TARJETA)
  const otras = todas.filter((c) => !tarjetas.includes(c))

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {tarjetas.map((c, i) => (
          <Aparecer key={c.slug} retraso={Math.min(i, 7) * 0.05} className="h-full">
            <Link
              href={`/${pais}/productos/${c.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-tarjeta transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-marca-200 hover:shadow-tarjeta-hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.imagen}
                  alt={c.nombre}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
              </div>
              <div className="flex flex-1 items-end justify-between gap-3 border-t border-zinc-100 p-4">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold tracking-wider text-marca-600 uppercase">{c.marca}</span>
                  <h3 className="mt-0.5 truncate font-sans text-[15px] leading-snug font-medium text-grafito sm:text-base">{c.nombre}</h3>
                  <span className="mt-1 block font-mono text-xs text-zinc-500">
                    {c.cantidad} {c.cantidad === 1 ? 'producto' : 'productos'}
                  </span>
                </div>
                <span className="flex size-8 shrink-0 -translate-x-1 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 transition-all duration-300 group-hover:translate-x-0 group-hover:bg-marca-500 group-hover:text-white">
                  <Icono nombre="flecha" tamano={15} />
                </span>
              </div>
            </Link>
          </Aparecer>
        ))}
      </div>

      {otras.length > 0 && (
        <Aparecer className="flex flex-wrap gap-2">
          {otras.map((c) => (
            <Link
              key={c.slug}
              href={`/${pais}/productos/${c.slug}`}
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium transition hover:border-marca-300 hover:text-marca-700 hover:shadow-tarjeta"
            >
              {c.imagen ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.imagen} alt="" className="size-8 rounded-full bg-white object-contain" loading="lazy" />
              ) : (
                <span className="size-8 rounded-full bg-zinc-100" />
              )}
              {c.nombre}
              <span className="font-mono text-xs text-zinc-400">{c.cantidad}</span>
            </Link>
          ))}
        </Aparecer>
      )}
    </div>
  )
}
