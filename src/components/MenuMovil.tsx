'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { Icono } from './Icono'
import { ICONO_MARCA } from '@/lib/marcas'
import { SelectorPais } from './SelectorPais'
import { Boton } from './ui/boton'
import { ContenidoPanel, Panel } from './ui/panel'

/** Menú del celular: un panel que sube desde abajo, con categorías, país y contacto. */
export function MenuMovil({
  pais,
  marcas,
  whatsapp,
  telefono,
}: {
  pais: CodigoPais
  marcas: MarcaMenu[]
  whatsapp?: string
  telefono?: { texto: string; link: string }
}) {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)
  return (
    <Panel open={abierto} onOpenChange={setAbierto}>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label="Abrir menú"
        className="inline-flex size-10 items-center justify-center rounded-full text-grafito transition hover:bg-zinc-100 lg:hidden"
      >
        <Icono nombre="menu" tamano={22} />
      </button>
      <ContenidoPanel titulo="Menú">
        <nav className="space-y-6" aria-label="Menú del celular">
          <div className="grid grid-cols-2 gap-2">
            <Link href={`/${pais}/productos`} onClick={cerrar} className="flex flex-col gap-3 rounded-2xl bg-marca-500 p-4 text-white">
              <Icono nombre="grilla" tamano={22} />
              <span className="font-medium">Todos los productos</span>
            </Link>
            <Link href={`/${pais}/distribuidores`} onClick={cerrar} className="flex flex-col gap-3 rounded-2xl bg-grafito p-4 text-white">
              <Icono nombre="ubicacion" tamano={22} />
              <span className="font-medium">Distribuidores</span>
            </Link>
          </div>
          {marcas.map((m) => (
            <div key={m.id}>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={16} className="text-marca-500" /> {m.nombre}
              </div>
              <div className="flex flex-wrap gap-2">
                {m.categorias.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/${pais}/productos/${c.slug}`}
                    onClick={cerrar}
                    className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm capitalize transition active:bg-marca-50"
                  >
                    {c.nombre.toLowerCase()} <span className="text-zinc-400">{c.cantidad}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-3">
            <span className="text-sm text-zinc-500">País</span>
            <SelectorPais actual={pais} />
          </div>
          <div className="grid gap-2">
            {whatsapp && (
              <Boton asChild variante="whatsapp" tamano="lg">
                <a href={whatsapp} target="_blank" rel="noopener">
                  <Icono nombre="whatsapp" /> Escribir por WhatsApp
                </a>
              </Boton>
            )}
            {telefono && (
              <Boton asChild variante="borde" tamano="lg">
                <a href={telefono.link}>
                  <Icono nombre="telefono" /> {telefono.texto}
                </a>
              </Boton>
            )}
          </div>
        </nav>
      </ContenidoPanel>
    </Panel>
  )
}
