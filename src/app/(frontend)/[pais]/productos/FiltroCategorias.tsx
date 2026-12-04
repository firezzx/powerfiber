import Link from 'next/link'
import type { ProductoResumen } from '@/components/TarjetaProducto'
import type { CodigoPais } from '@/lib/paises'
import type { Categoria } from '@/payload-types'

/** Chips de categorías con la cantidad de productos en el país. Solo muestra las que tienen productos. */
export function FiltroCategorias({
  pais,
  categorias,
  resumenes,
  actual,
}: {
  pais: CodigoPais
  categorias: Categoria[]
  resumenes: ProductoResumen[]
  actual?: string
}) {
  const conteo = new Map<string, number>()
  for (const r of resumenes) for (const c of r.categorias) conteo.set(c, (conteo.get(c) ?? 0) + 1)
  return (
    <nav className="chips" aria-label="Categorías">
      <Link href={`/${pais}/productos`} className={`chip ${!actual ? 'chip--activo' : ''}`} aria-current={!actual ? 'page' : undefined}>
        Todos
      </Link>
      {categorias
        .filter((c) => conteo.has(c.slug))
        .map((c) => (
          <Link
            key={c.id}
            href={`/${pais}/productos/${c.slug}`}
            className={`chip ${actual === c.slug ? 'chip--activo' : ''}`}
            aria-current={actual === c.slug ? 'page' : undefined}
          >
            {c.nombre} <span>{conteo.get(c.slug)}</span>
          </Link>
        ))}
    </nav>
  )
}
