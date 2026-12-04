'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { NavigationMenu } from 'radix-ui'
import type { MarcaMenu } from '@/lib/catalogo'
import { ICONO_MARCA } from '@/lib/marcas'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'

/** "Productos" despliega las categorías de cada marca, con una imagen de muestra y la cantidad del país. */
export function MegaMenu({
  pais,
  marcas,
  activo,
  resaltado,
  alEntrar,
}: {
  pais: CodigoPais
  marcas: MarcaMenu[]
  activo: boolean
  resaltado: boolean
  alEntrar: () => void
}) {
  const total = marcas.reduce((s, m) => s + m.cantidad, 0)
  return (
    <NavigationMenu.Root delayDuration={80}>
      <NavigationMenu.List className="flex items-center">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            onMouseEnter={alEntrar}
            className={cn(
              'group relative inline-flex h-10 items-center gap-1 rounded-full px-4 text-[15px] font-medium transition-colors outline-none',
              activo ? 'text-marca-600' : 'text-zinc-600 hover:text-grafito data-[state=open]:text-grafito',
            )}
          >
            {resaltado && <motion.span layoutId="nav-resaltado" className="absolute inset-0 -z-10 rounded-full bg-zinc-100" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />}
            Productos
            <Icono nombre="desplegar" tamano={14} className="text-zinc-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
            {activo && <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marca-500" />}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="w-[min(1040px,calc(100vw-3rem))] p-2.5 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in">
            <div className="grid grid-cols-[1.7fr_1fr_1fr_250px] gap-1.5" data-lenis-prevent>
              {marcas.map((m) => (
                <div key={m.id} className="rounded-2xl p-3">
                  <Link
                    href={`/${pais}/productos/${m.categorias[0]?.slug ?? ''}`}
                    className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-400 uppercase hover:text-marca-600"
                  >
                    <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={15} className="text-marca-500" />
                    {m.nombre}
                    <span className="ml-auto font-mono tracking-normal text-zinc-300">{m.cantidad}</span>
                  </Link>
                  <ul className={cn('gap-x-2', m.categorias.length > 8 ? 'grid grid-cols-2' : 'grid')}>
                    {m.categorias.map((c) => (
                      <li key={c.slug}>
                        <NavigationMenu.Link asChild>
                          <Link
                            href={`/${pais}/productos/${c.slug}`}
                            className="group/cat flex items-center gap-2.5 rounded-xl p-1.5 text-sm text-grafito transition hover:bg-marca-50 hover:text-marca-700"
                          >
                            <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-100 bg-white transition group-hover/cat:border-marca-200">
                              {c.imagen ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={c.imagen} alt="" width={32} height={32} loading="lazy" className="size-full object-contain p-0.5 transition-transform duration-300 group-hover/cat:scale-110" />
                              ) : (
                                <Icono nombre="cajas" tamano={14} className="text-zinc-300" />
                              )}
                            </span>
                            <span className="truncate">{c.nombre}</span>
                          </Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col gap-1.5">
                <NavigationMenu.Link asChild>
                  <Link href={`/${pais}/productos`} className="group/todo relative flex flex-1 flex-col overflow-hidden rounded-2xl bg-grafito-950 p-5 text-white">
                    <video aria-hidden className="absolute inset-0 size-full object-cover opacity-50 transition-opacity duration-500 group-hover/todo:opacity-80" src="/videos/lineas.mp4" poster="/videos/lineas.webp" autoPlay muted loop playsInline preload="none" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-grafito-950 via-grafito-950/40 to-transparent" />
                    <Icono nombre="grilla" tamano={22} className="relative text-marca-300" />
                    <span className="relative mt-auto pt-10 font-display text-4xl font-semibold tracking-tight">{total}</span>
                    <span className="relative text-sm text-white/70">productos disponibles</span>
                    <span className="relative mt-3 inline-flex items-center gap-1 text-sm font-medium text-marca-300">
                      Ver catálogo <Icono nombre="flecha" tamano={14} />
                    </span>
                  </Link>
                </NavigationMenu.Link>
                <a
                  href="/catalogo-powerfiber.pdf"
                  target="_blank"
                  rel="noopener"
                  className="group/pdf flex items-center gap-3 rounded-2xl border border-zinc-200 p-3 transition hover:border-marca-300 hover:bg-marca-50"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-marca-500 text-white">
                    <Icono nombre="documento" tamano={18} />
                  </span>
                  <span className="text-sm">
                    <span className="block font-medium">Catálogo PDF</span>
                    <span className="text-xs text-zinc-500">Descargalo completo</span>
                  </span>
                  <Icono nombre="descarga" tamano={16} className="ml-auto text-zinc-400 group-hover/pdf:text-marca-600" />
                </a>
              </div>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <div className="absolute top-full left-1/2 -translate-x-1/2">
        <NavigationMenu.Viewport className="relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/95 shadow-[0_30px_80px_-20px_rgb(17_17_19/35%)] backdrop-blur-2xl transition-[width,height] duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98] data-[state=open]:slide-in-from-top-2" />
      </div>
    </NavigationMenu.Root>
  )
}
