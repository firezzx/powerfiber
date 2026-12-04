import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { BANNER_CATEGORIA } from '@/lib/imagenes'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Aparecer } from '../efectos/Aparecer'
import { Icono } from '../Icono'

/** Categorías con foto: tres grandes arriba y el resto en franjas. Las fotos ya traen el nombre de la categoría. */
export function GrillaCategorias({ pais, marcas }: { pais: CodigoPais; marcas: MarcaMenu[] }) {
  const todas = marcas.flatMap((m) => m.categorias)
  const conFoto = todas.filter((c) => BANNER_CATEGORIA[c.slug]).sort((a, b) => b.cantidad - a.cantidad)
  const grandes = ['adss', 'cajas-nap', 'racks'].map((s) => conFoto.find((c) => c.slug === s)).filter((c) => !!c)
  const resto = conFoto.filter((c) => !grandes.includes(c)).slice(0, 6)
  const otras = todas.filter((c) => !BANNER_CATEGORIA[c.slug])

  const tarjeta = (c: (typeof todas)[number], grande: boolean, i: number) => (
    <Aparecer key={c.slug} retraso={Math.min(i, 5) * 0.06}>
      <Link
        href={`/${pais}/productos/${c.slug}`}
        className={cn(
          'group relative block overflow-hidden rounded-3xl bg-grafito-950 ring-1 ring-zinc-900/5',
          grande ? 'aspect-[4/3] sm:aspect-[3/2.4]' : 'aspect-[3.2/1]',
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BANNER_CATEGORIA[c.slug]}
          alt={c.nombre}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-grafito-950/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
        <div aria-hidden className="absolute inset-0 rounded-[inherit] ring-0 ring-marca-500 ring-inset transition-all duration-300 group-hover:ring-4" />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs text-white backdrop-blur-md">{c.cantidad} productos</span>
          <span className="flex size-10 translate-x-2 items-center justify-center rounded-full bg-white text-grafito opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:bg-marca-500 group-hover:text-white group-hover:opacity-100">
            <Icono nombre="flecha" tamano={18} />
          </span>
        </div>
      </Link>
    </Aparecer>
  )

  return (
    <div className="space-y-4">
      {grandes.length > 0 && <div className="grid gap-4 sm:grid-cols-3">{grandes.map((c, i) => tarjeta(c, true, i))}</div>}
      {resto.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{resto.map((c, i) => tarjeta(c, false, i + 3))}</div>}
      {otras.length > 0 && (
        <Aparecer className="flex flex-wrap gap-2 pt-4">
          {otras.map((c) => (
            <Link
              key={c.slug}
              href={`/${pais}/productos/${c.slug}`}
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium transition hover:border-marca-300 hover:text-marca-700 hover:shadow-tarjeta"
            >
              {c.imagen ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.imagen} alt="" className="size-8 rounded-full bg-zinc-50 object-contain p-0.5" loading="lazy" />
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
