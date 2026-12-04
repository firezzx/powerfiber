'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { DropdownMenu } from 'radix-ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { normalizar } from '@/lib/busqueda'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'
import { ICONO_MARCA } from '@/lib/marcas'
import { TarjetaProducto, type ProductoResumen } from './TarjetaProducto'
import { Boton } from './ui/boton'
import { precargarVista, VistaRapida } from './VistaRapida'
import { ContenidoPanel, Panel } from './ui/panel'

const ORDENES = {
  relevancia: 'Destacados',
  nombre: 'Nombre (A-Z)',
  nuevos: 'Novedades primero',
} as const
type Orden = keyof typeof ORDENES
type Vista = 'grilla' | 'lista'
const LOTE = 24

/**
 * Lista de categorías por marca, en grupos desplegables: queda abierta la marca de la categoría actual (o la primera),
 * así la lista entra entera sin barra de desplazamiento. Se usa en la columna lateral y en el panel del celular.
 */
function Filtros({
  pais,
  marcas,
  actual,
  total,
  alElegir,
}: {
  pais: CodigoPais
  marcas: MarcaMenu[]
  actual?: string
  total: number
  alElegir?: () => void
}) {
  const inicial = marcas.find((m) => m.categorias.some((c) => c.slug === actual))?.id ?? marcas[0]?.id
  const [abiertas, setAbiertas] = useState<Set<number>>(() => new Set(inicial ? [inicial] : []))
  const alternar = (id: number) =>
    setAbiertas((a) => {
      const n = new Set(a)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  const enlace = (activo: boolean) =>
    cn(
      'flex items-center justify-between rounded-lg px-3 py-1.5 text-sm transition',
      activo ? 'bg-marca-50 font-medium text-marca-700' : 'text-zinc-600 hover:bg-zinc-100 hover:text-grafito',
    )
  return (
    <nav aria-label="Categorías" className="space-y-1">
      <Link
        href={`/${pais}/productos`}
        onClick={alElegir}
        className={cn(
          'mb-3 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition',
          !actual ? 'bg-marca-500 text-white' : 'bg-zinc-100 text-grafito hover:bg-zinc-200/70',
        )}
        aria-current={!actual ? 'page' : undefined}
      >
        <span className="flex items-center gap-2">
          <Icono nombre="grilla" tamano={16} /> Todos los productos
        </span>
        <span className={cn('text-xs', !actual ? 'text-white/80' : 'text-zinc-400')}>{total}</span>
      </Link>
      {marcas.map((m) => {
        const abierta = abiertas.has(m.id)
        return (
          <div key={m.id} className="border-b border-zinc-100 last:border-b-0">
            <button
              type="button"
              onClick={() => alternar(m.id)}
              aria-expanded={abierta}
              className="flex w-full items-center gap-2 px-3 py-3 text-left"
            >
              <span className="flex-1 font-power text-[10px] tracking-[0.05em] text-grafito">{m.nombre}</span>
              <span className="text-xs text-zinc-400">{m.cantidad}</span>
              <Icono
                nombre="desplegar"
                tamano={15}
                className={cn('text-zinc-400 transition-transform duration-300', abierta && 'rotate-180')}
              />
            </button>
            <motion.div
              initial={false}
              animate={{ height: abierta ? 'auto' : 0, opacity: abierta ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="pb-3">
                {m.categorias.map((c) => {
                  const activo = actual === c.slug
                  return (
                    <li key={c.slug}>
                      <Link
                        href={`/${pais}/productos/${c.slug}`}
                        onClick={alElegir}
                        className={enlace(activo)}
                        aria-current={activo ? 'page' : undefined}
                        tabIndex={abierta ? undefined : -1}
                      >
                        <span>{c.nombre}</span>
                        <span className={cn('text-xs', activo ? 'text-marca-500' : 'text-zinc-400')}>{c.cantidad}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </div>
        )
      })}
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
  whatsapp,
}: {
  whatsapp?: string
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
  const [marca, setMarca] = useState<string | null>(null)
  const [vista, setVista] = useState<Vista>('grilla')
  const [visibles, setVisibles] = useState(LOTE)
  const [rapida, setRapida] = useState<string | null>(null)
  const centinela = useRef<HTMLDivElement>(null)

  // Marcas presentes en este listado, para el selector de arriba.
  const marcasListado = useMemo(() => {
    const cuenta = new Map<string, number>()
    for (const p of productos) if (p.marca) cuenta.set(p.marca, (cuenta.get(p.marca) ?? 0) + 1)
    return [...cuenta.entries()]
  }, [productos])

  const filtrados = useMemo(() => {
    const terminos = normalizar(q).split(/\s+/).filter(Boolean)
    const lista = productos.filter(
      (p) => (!marca || p.marca === marca) && terminos.every((t) => p.texto.includes(t)),
    )
    if (orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    if (orden === 'nuevos') lista.sort((a, b) => Number(!!b.nuevo) - Number(!!a.nuevo))
    return lista
  }, [productos, q, orden, marca])

  // Al cambiar el filtro se vuelve al primer lote.
  const claveFiltro = `${q}|${orden}|${marca}`
  const [filtroPrevio, setFiltroPrevio] = useState(claveFiltro)
  if (filtroPrevio !== claveFiltro) {
    setFiltroPrevio(claveFiltro)
    setVisibles(LOTE)
  }

  // Carga el siguiente lote al acercarse al final.
  const hayMas = visibles < filtrados.length
  useEffect(() => {
    const el = centinela.current
    if (!el || !hayMas) return
    const obs = new IntersectionObserver(
      (e) => e[0]?.isIntersecting && setVisibles((v) => v + LOTE),
      { rootMargin: '600px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [hayMas])

  function abrirRapida(slug: string) {
    precargarVista(pais, slug)
    setRapida(slug)
  }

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
        <div>
          <Filtros pais={pais} marcas={marcas} actual={actual} total={total} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-[80px] z-20 -mx-4 mb-4 flex flex-wrap items-center gap-2 border-b border-zinc-100 bg-white/85 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-3xl sm:border sm:border-zinc-200/70 sm:px-3 sm:shadow-tarjeta">
          <label className="group flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-4 transition focus-within:border-marca-400 focus-within:shadow-[0_0_0_4px_rgb(0_152_218/10%)]">
            <Icono
              nombre="buscar"
              tamano={18}
              className="text-zinc-400 group-focus-within:text-marca-500"
            />
            <input
              type="search"
              value={q}
              placeholder={placeholder}
              aria-label={placeholder}
              onChange={(e) => buscar(e.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button
                type="button"
                onClick={() => buscar('')}
                aria-label="Borrar búsqueda"
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-grafito"
              >
                <Icono nombre="no" tamano={16} />
              </button>
            )}
          </label>

          <Panel open={panel} onOpenChange={setPanel}>
            <Boton variante="borde" className="lg:hidden" onClick={() => setPanel(true)}>
              <Icono nombre="filtros" tamano={18} /> Categorías
            </Boton>
            <ContenidoPanel
              titulo="Categorías"
              descripcion="Elegí una categoría para filtrar el catálogo."
            >
              <Filtros
                pais={pais}
                marcas={marcas}
                actual={actual}
                total={total}
                alElegir={() => setPanel(false)}
              />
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

          <div
            className="hidden items-center rounded-full bg-zinc-100 p-1 sm:flex"
            role="group"
            aria-label="Vista"
          >
            {(['grilla', 'lista'] as Vista[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVista(v)}
                aria-pressed={vista === v}
                aria-label={v === 'grilla' ? 'Ver en grilla' : 'Ver en lista'}
                className={cn(
                  'relative flex size-9 items-center justify-center rounded-full transition-colors',
                  vista === v ? 'text-grafito' : 'text-zinc-400 hover:text-grafito',
                )}
              >
                {vista === v && (
                  <motion.span
                    layoutId="vista-activa"
                    className="absolute inset-0 rounded-full bg-white shadow-sm"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative">
                  <Icono nombre={v === 'grilla' ? 'grilla' : 'capas'} tamano={16} />
                </span>
              </button>
            ))}
          </div>

          <p className="w-full px-1 text-sm text-zinc-500 sm:w-auto sm:pl-2" aria-live="polite">
            <strong className="font-semibold text-grafito">{filtrados.length}</strong>{' '}
            {filtrados.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        {marcasListado.length > 1 && (
          <div
            className="sin-scrollbar -mx-4 mb-6 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            role="group"
            aria-label="Filtrar por marca"
          >
            {[null, ...marcasListado.map(([m]) => m)].map((m) => {
              const activo = marca === m
              const cantidad = m ? marcasListado.find(([n]) => n === m)?.[1] : productos.length
              return (
                <button
                  key={m ?? 'todas'}
                  type="button"
                  onClick={() => setMarca(m)}
                  aria-pressed={activo}
                  className={cn(
                    'relative flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                    activo
                      ? 'border-transparent text-white'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-grafito',
                  )}
                >
                  {activo && (
                    <motion.span
                      layoutId="marca-activa"
                      className="absolute inset-0 rounded-full bg-grafito"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {m && (
                      <Icono
                        nombre={ICONO_MARCA[m] ?? 'cajas'}
                        tamano={15}
                        className={activo ? 'text-celeste' : 'text-marca-500'}
                      />
                    )}
                    {m ?? 'Todas las marcas'}
                    <span className={cn('text-xs', activo ? 'text-white/60' : 'text-zinc-400')}>
                      {cantidad}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {filtrados.length ? (
          <>
            <motion.ul
              layout
              className={cn(
                'grid',
                vista === 'grilla'
                  ? 'grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4'
                  : 'gap-3',
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filtrados.slice(0, visibles).map((p, i) => (
                  <motion.li
                    key={p.slug}
                    layout="position"
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                      delay: (i % LOTE) * 0.025,
                    }}
                  >
                    <TarjetaProducto
                      p={p}
                      pais={pais}
                      prioridad={i < 4}
                      fila={vista === 'lista'}
                      alVistaRapida={abrirRapida}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
            {hayMas && (
              <div ref={centinela} className="mt-10 flex justify-center">
                <Boton variante="borde" onClick={() => setVisibles((v) => v + LOTE)}>
                  Ver más productos{' '}
                  <span className="text-zinc-400">({filtrados.length - visibles})</span>
                </Boton>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-200 px-6 py-20 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-marca-50 text-marca-500">
              <Icono nombre="buscar" tamano={26} alAparecer />
            </span>
            <p className="mt-5 text-lg font-medium">
              {q ? <>No encontramos productos para “{q}”</> : 'No hay productos con este filtro'}
            </p>
            <p className="mt-1 text-zinc-500">
              Probá con otra palabra, el código del modelo o revisá la categoría elegida.
            </p>
            <Boton
              variante="borde"
              className="mt-6"
              onClick={() => {
                buscar('')
                setMarca(null)
              }}
            >
              Borrar filtros
            </Boton>
          </div>
        )}
      </div>
      <VistaRapida pais={pais} slug={rapida} alCerrar={() => setRapida(null)} whatsapp={whatsapp} />
    </div>
  )
}
