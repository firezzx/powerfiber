'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { DropdownMenu } from 'radix-ui'
import { useMemo, useState } from 'react'
import { normalizar } from '@/lib/busqueda'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'
import { ICONO_MARCA } from '@/lib/marcas'
import { TarjetaProducto, type ProductoResumen } from './TarjetaProducto'
import { Boton } from './ui/boton'
import { ContenidoPanel, Panel } from './ui/panel'

const ORDENES = {
  relevancia: 'Destacados',
  nombre: 'Nombre (A-Z)',
  nuevos: 'Novedades primero',
} as const
type Orden = keyof typeof ORDENES

/** Lista de categorías por marca. Se usa en la columna lateral y en el panel del celular. */
function Filtros({ pais, marcas, actual, total, alElegir }: { pais: CodigoPais; marcas: MarcaMenu[]; actual?: string; total: number; alElegir?: () => void }) {
  const enlace = (activo: boolean) =>
    cn(
      'group/f flex items-center justify-between rounded-xl px-3 py-2 text-sm transition',
      activo ? 'bg-marca-500 font-medium text-white shadow-[0_6px_16px_-6px_rgb(0_152_218/60%)]' : 'text-zinc-600 hover:bg-zinc-100 hover:text-grafito',
    )
  const conteo = (activo: boolean) => cn('text-xs', activo ? 'text-white/80' : 'text-zinc-400')
  return (
    <nav aria-label="Categorías" className="space-y-6">
      <Link href={`/${pais}/productos`} onClick={alElegir} className={enlace(!actual)} aria-current={!actual ? 'page' : undefined}>
        <span className="flex items-center gap-2">
          <Icono nombre="grilla" tamano={16} /> Todos los productos
        </span>
        <span className={conteo(!actual)}>{total}</span>
      </Link>
      {marcas.map((m) => (
        <div key={m.id}>
          <div className="mb-1.5 flex items-center gap-2 px-3 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
            <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={14} className="text-marca-500" /> {m.nombre}
          </div>
          <ul className="space-y-0.5">
            {m.categorias.map((c) => {
              const activo = actual === c.slug
              return (
                <li key={c.slug}>
                  <Link href={`/${pais}/productos/${c.slug}`} onClick={alElegir} className={enlace(activo)} aria-current={activo ? 'page' : undefined}>
                    <span className="capitalize">{c.nombre.toLowerCase()}</span>
                    <span className={conteo(activo)}>{c.cantidad}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

/** Catálogo: filtra en el navegador, así la búsqueda es instantánea y no consulta al servidor en cada tecla. */
export function Catalogo({
  productos,
  pais,
  placeholder,
  marcas,
  actual,
  total,
}: {
  productos: ProductoResumen[]
  pais: CodigoPais
  placeholder: string
  marcas: MarcaMenu[]
  actual?: string
  total: number
}) {
  const params = useSearchParams()
  const router = useRouter()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [orden, setOrden] = useState<Orden>('relevancia')
  const [panel, setPanel] = useState(false)

  const filtrados = useMemo(() => {
    const terminos = normalizar(q).split(/\s+/).filter(Boolean)
    const lista = terminos.length ? productos.filter((p) => terminos.every((t) => p.texto.includes(t))) : [...productos]
    if (orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    if (orden === 'nuevos') lista.sort((a, b) => Number(!!b.nuevo) - Number(!!a.nuevo))
    return lista
  }, [productos, q, orden])

  function buscar(valor: string) {
    setQ(valor)
    const url = new URL(window.location.href)
    if (valor) url.searchParams.set('q', valor)
    else url.searchParams.delete('q')
    router.replace(url.pathname + url.search, { scroll: false })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-2 pb-6">
          <Filtros pais={pais} marcas={marcas} actual={actual} total={total} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-16 z-20 -mx-4 mb-6 flex flex-wrap items-center gap-2 border-b border-zinc-100 bg-white/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:border-zinc-200/70 sm:px-3 lg:top-[88px]">
          <label className="group flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-4 transition focus-within:border-marca-400 focus-within:shadow-[0_0_0_4px_rgb(0_152_218/10%)]">
            <Icono nombre="buscar" tamano={18} className="text-zinc-400 group-focus-within:text-marca-500" />
            <input
              type="search"
              value={q}
              placeholder={placeholder}
              aria-label={placeholder}
              onChange={(e) => buscar(e.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => buscar('')} aria-label="Borrar búsqueda" className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-grafito">
                <Icono nombre="no" tamano={16} />
              </button>
            )}
          </label>

          <Panel open={panel} onOpenChange={setPanel}>
            <Boton variante="borde" className="lg:hidden" onClick={() => setPanel(true)}>
              <Icono nombre="filtros" tamano={18} /> Categorías
            </Boton>
            <ContenidoPanel titulo="Categorías" descripcion="Elegí una categoría para filtrar el catálogo.">
              <Filtros pais={pais} marcas={marcas} actual={actual} total={total} alElegir={() => setPanel(false)} />
            </ContenidoPanel>
          </Panel>

          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
              <Boton variante="borde" aria-label={`Ordenar: ${ORDENES[orden]}`}>
                <Icono nombre="tendencia" tamano={18} />
                <span className="hidden sm:inline">{ORDENES[orden]}</span>
              </Boton>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 min-w-48 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
              >
                <DropdownMenu.RadioGroup value={orden} onValueChange={(v) => setOrden(v as Orden)}>
                  {(Object.keys(ORDENES) as Orden[]).map((o) => (
                    <DropdownMenu.RadioItem
                      key={o}
                      value={o}
                      className="flex cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm outline-none data-[highlighted]:bg-marca-50 data-[highlighted]:text-marca-800"
                    >
                      {ORDENES[o]}
                      <DropdownMenu.ItemIndicator>
                        <Icono nombre="si" tamano={16} className="text-marca-500" />
                      </DropdownMenu.ItemIndicator>
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          <p className="w-full px-1 text-sm text-zinc-500 sm:w-auto sm:pl-2" aria-live="polite">
            <strong className="font-semibold text-grafito">{filtrados.length}</strong> {filtrados.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        {filtrados.length ? (
          <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtrados.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout="position"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <TarjetaProducto p={p} pais={pais} prioridad={i < 4} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-200 px-6 py-20 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-marca-50 text-marca-500">
              <Icono nombre="buscar" tamano={26} alAparecer />
            </span>
            <p className="mt-5 text-lg font-medium">No encontramos productos para “{q}”</p>
            <p className="mt-1 text-zinc-500">Probá con otra palabra, el código del modelo o revisá la categoría elegida.</p>
            <Boton variante="borde" className="mt-6" onClick={() => buscar('')}>
              Borrar búsqueda
            </Boton>
          </div>
        )}
      </div>
    </div>
  )
}
