'use client'

import { Command } from 'cmdk'
import { Dialog } from 'radix-ui'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { normalizar } from '@/lib/busqueda'
import type { ItemBusqueda } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'

type Indice = { productos: ItemBusqueda[]; categorias: { slug: string; nombre: string; cantidad: number; marca: string }[] }

const cacheIndice = new Map<CodigoPais, Promise<Indice>>()
const cargarIndice = (pais: CodigoPais) => {
  if (!cacheIndice.has(pais)) {
    cacheIndice.set(
      pais,
      fetch(`/${pais}/indice.json`).then((r) => {
        if (!r.ok) throw new Error('No se pudo cargar el buscador')
        return r.json()
      }),
    )
  }
  return cacheIndice.get(pais)!
}

/** Coincide si todas las palabras buscadas están en el texto (sin tildes ni mayúsculas). */
const filtro = (valor: string, busqueda: string) => {
  const terminos = normalizar(busqueda).split(/\s+/).filter(Boolean)
  return terminos.every((t) => valor.includes(t)) ? 1 : 0
}

/**
 * Buscador rápido (cmdk). Se abre con el botón, con Ctrl+K / ⌘K o con "/". Busca entre todos los productos del país
 * al instante, sin consultar al servidor en cada tecla.
 */
export function Buscador({ pais, placeholder, oscuro = false }: { pais: CodigoPais; placeholder: string; oscuro?: boolean }) {
  const [abierto, setAbierto] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [indice, setIndice] = useState<Indice | null>(null)
  const [error, setError] = useState(false)
  const router = useRouter()

  const abrir = useCallback(() => setAbierto(true), [])

  useEffect(() => {
    const teclas = (e: KeyboardEvent) => {
      const escribiendo = e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]')
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !escribiendo)) {
        e.preventDefault()
        setAbierto((a) => !a)
      }
    }
    window.addEventListener('keydown', teclas)
    return () => window.removeEventListener('keydown', teclas)
  }, [])

  useEffect(() => {
    if (!abierto || indice) return
    cargarIndice(pais)
      .then(setIndice)
      .catch(() => setError(true))
  }, [abierto, indice, pais])

  function ir(ruta: string) {
    setAbierto(false)
    setBusqueda('')
    router.push(ruta)
  }

  return (
    <Dialog.Root open={abierto} onOpenChange={setAbierto}>
      <>
        <button
          type="button"
          onClick={abrir}
          onMouseEnter={() => cargarIndice(pais)}
          className={cn(
            'group hidden h-10 w-40 items-center gap-2 rounded-xl border pr-1.5 pl-3 text-sm transition-all duration-300 md:flex',
            oscuro
              ? 'border-white/10 bg-white/[0.06] text-white/55 hover:border-white/25 hover:bg-white/10 hover:text-white/80'
              : 'border-zinc-200/80 bg-zinc-50/80 text-zinc-500 hover:border-marca-300 hover:bg-white hover:shadow-[0_0_0_4px_rgb(0_152_218/8%)]',
          )}
        >
          <Icono nombre="buscar" tamano={16} className={oscuro ? 'text-white/50' : 'text-zinc-400 group-hover:text-marca-500'} />
          <span className="flex-1 truncate text-left">Buscar…</span>
          <kbd
            className={cn(
              'hidden rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] lg:inline',
              oscuro ? 'border-white/10 bg-white/5 text-white/45' : 'border-zinc-200 bg-white text-zinc-400',
            )}
          >
            Ctrl K
          </kbd>
        </button>
        <button
          type="button"
          onClick={abrir}
          aria-label={placeholder}
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-xl transition md:hidden',
            oscuro ? 'text-white hover:bg-white/10' : 'text-grafito hover:bg-zinc-100',
          )}
        >
          <Icono nombre="buscar" tamano={20} />
        </button>
      </>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-grafito-950/40 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed top-[12dvh] left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-2">
          <Dialog.Title className="sr-only">Buscar productos</Dialog.Title>
          <Dialog.Description className="sr-only">Escribí el nombre, el modelo o la categoría.</Dialog.Description>
          <Command filter={filtro} loop className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-zinc-100 px-4">
              <Icono nombre="buscar" tamano={20} className="text-marca-500" />
              <Command.Input
                value={busqueda}
                onValueChange={setBusqueda}
                placeholder={placeholder}
                className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-zinc-400"
              />
              <Dialog.Close className="rounded-md border border-zinc-200 px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 hover:text-grafito">
                Esc
              </Dialog.Close>
            </div>
            <Command.List className="max-h-[60dvh] scroll-py-2 overflow-y-auto overscroll-contain p-2">
              {!indice && !error && (
                <Command.Loading>
                  <div className="space-y-2 p-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <div key={i} className="flex animate-pulse items-center gap-3">
                        <div className="size-11 rounded-lg bg-zinc-100" />
                        <div className="h-3 flex-1 rounded bg-zinc-100" />
                      </div>
                    ))}
                  </div>
                </Command.Loading>
              )}
              {error && <p className="p-6 text-center text-sm text-zinc-500">No se pudo cargar el buscador. Probá de nuevo.</p>}
              {indice && (
                <>
                  <Command.Empty className="p-8 text-center text-sm text-zinc-500">
                    No encontramos productos para “{busqueda}”.
                  </Command.Empty>
                  <Command.Group heading="Categorías" className={grupo}>
                    {indice.categorias.map((c) => (
                      <Command.Item
                        key={c.slug}
                        value={normalizar(`${c.nombre} ${c.marca} categoria ${c.slug}`)}
                        onSelect={() => ir(`/${pais}/productos/${c.slug}`)}
                        className={item}
                      >
                        <span className="flex size-9 items-center justify-center rounded-lg bg-marca-50 text-marca-600">
                          <Icono nombre="capas" tamano={18} />
                        </span>
                        <span className="flex-1">
                          {c.nombre} <span className="text-xs text-zinc-400">· {c.marca}</span>
                        </span>
                        <span className="text-xs text-zinc-400">{c.cantidad}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                  <Command.Group heading="Productos" className={grupo}>
                    {indice.productos.map((p) => (
                      <Command.Item key={p.slug} value={`${p.texto} ${p.slug}`} onSelect={() => ir(`/${pais}/producto/${p.slug}`)} className={item}>
                        <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-100 bg-white">
                          {p.imagen ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.imagen} alt="" width={44} height={44} loading="lazy" className="size-full object-contain" />
                          ) : (
                            <Icono nombre="cajas" tamano={18} className="text-zinc-300" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{p.nombre}</span>
                          <span className="block truncate font-mono text-xs text-zinc-500">
                            {p.modelo}
                            {p.marca && ` · ${p.marca}`}
                          </span>
                        </span>
                        <Icono nombre="derecha" tamano={16} className="text-zinc-300 transition group-data-[selected=true]/item:translate-x-0.5 group-data-[selected=true]/item:text-marca-500" />
                      </Command.Item>
                    ))}
                  </Command.Group>
                </>
              )}
            </Command.List>
            <div className="flex items-center justify-between gap-4 border-t border-zinc-100 bg-zinc-50/70 px-4 py-2.5 text-xs text-zinc-500">
              <span className="hidden items-center gap-3 sm:flex">
                <span><kbd className={tecla}>↑</kbd> <kbd className={tecla}>↓</kbd> para moverte</span>
                <span><kbd className={tecla}>Enter</kbd> para abrir</span>
              </span>
              {busqueda && (
                <button type="button" onClick={() => ir(`/${pais}/productos?q=${encodeURIComponent(busqueda)}`)} className="ml-auto inline-flex items-center gap-1 font-medium text-marca-600 hover:text-marca-700">
                  Ver todos los resultados <Icono nombre="flecha" tamano={14} />
                </button>
              )}
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

const grupo = cn(
  '[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-zinc-400 [&_[cmdk-group-heading]]:uppercase',
)
const item =
  'group/item flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-sm text-grafito data-[selected=true]:bg-marca-50 data-[selected=true]:text-marca-800'
const tecla = 'rounded border border-zinc-200 bg-white px-1 font-mono text-[10px]'
