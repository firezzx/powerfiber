'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { normalizar } from '@/lib/busqueda'
import type { CodigoPais } from '@/lib/paises'
import { Icono } from './Icono'
import { TarjetaProducto, type ProductoResumen } from './TarjetaProducto'


/** Filtra en el navegador: la página llega armada y la búsqueda es instantánea, sin consultar al servidor. */
export function Catalogo({ productos, pais, placeholder }: { productos: ProductoResumen[]; pais: CodigoPais; placeholder: string }) {
  const params = useSearchParams()
  const router = useRouter()
  const q = params.get('q') ?? ''

  const filtrados = useMemo(() => {
    const terminos = normalizar(q).split(/\s+/).filter(Boolean)
    if (!terminos.length) return productos
    return productos.filter((p) => terminos.every((t) => p.texto.includes(t)))
  }, [productos, q])

  function buscar(valor: string) {
    const url = new URL(window.location.href)
    if (valor) url.searchParams.set('q', valor)
    else url.searchParams.delete('q')
    router.replace(url.pathname + url.search, { scroll: false })
  }

  return (
    <>
      <div className="catalogo__barra">
        <label className="buscador buscador--grande">
          <Icono nombre="buscar" tamano={18} className="buscador__icono" />
          <input type="search" defaultValue={q} placeholder={placeholder} aria-label={placeholder} onChange={(e) => buscar(e.target.value)} />
        </label>
        <p className="catalogo__conteo" aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>
      {filtrados.length ? (
        <div className="grilla-productos">
          {filtrados.map((p) => (
            <TarjetaProducto key={p.slug} p={p} pais={pais} />
          ))}
        </div>
      ) : (
        <p className="vacio">No encontramos productos para “{q}”.</p>
      )}
    </>
  )
}
