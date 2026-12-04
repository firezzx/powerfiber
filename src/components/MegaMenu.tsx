'use client'

import Link from 'next/link'
import { NavigationMenu } from 'radix-ui'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { ICONO_MARCA } from '@/lib/marcas'
import { Icono } from './Icono'


const enlace = 'inline-flex h-10 items-center gap-1 rounded-full px-4 text-[15px] font-medium text-grafito transition hover:bg-zinc-100 data-[active]:text-marca-600'

/** Menú principal. "Productos" despliega las categorías de cada marca con la cantidad de productos del país. */
export function MegaMenu({ pais, marcas, total }: { pais: CodigoPais; marcas: MarcaMenu[]; total: number }) {
  return (
    <NavigationMenu.Root className="relative z-10 hidden lg:block" aria-label="Principal">
      <NavigationMenu.List className="flex items-center gap-1">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className={`${enlace} group data-[state=open]:bg-zinc-100`}>
            Productos
            <Icono nombre="desplegar" tamano={14} className="text-zinc-400 transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="absolute top-0 left-0 w-[min(980px,calc(100vw-4rem))] p-3 data-[motion=from-end]:animate-in data-[motion=from-end]:fade-in data-[motion=from-start]:animate-in data-[motion=from-start]:fade-in">
            <div className="grid grid-cols-[2fr_1fr_1fr_220px] gap-2">
              {marcas.map((m) => (
                <div key={m.id} className="rounded-2xl p-3">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={16} className="text-marca-500" />
                    {m.nombre}
                  </div>
                  <ul className={m.categorias.length > 8 ? 'columns-2 gap-x-3 [&>li]:break-inside-avoid [&>li]:pb-0.5' : 'space-y-0.5'}>
                    {m.categorias.map((c) => (
                      <li key={c.slug}>
                        <NavigationMenu.Link asChild>
                          <Link
                            href={`/${pais}/productos/${c.slug}`}
                            className="group/cat flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-grafito transition hover:bg-marca-50 hover:text-marca-700"
                          >
                            <span className="capitalize">{c.nombre.toLowerCase()}</span>
                            <span className="rounded-full bg-zinc-100 px-1.5 text-[11px] text-zinc-500 group-hover/cat:bg-white group-hover/cat:text-marca-600">
                              {c.cantidad}
                            </span>
                          </Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <NavigationMenu.Link asChild>
                <Link
                  href={`/${pais}/productos`}
                  className="group/todo relative flex flex-col justify-end overflow-hidden rounded-2xl bg-grafito p-5 text-white"
                >
                  <div aria-hidden className="absolute -top-10 -right-10 size-40 rounded-full bg-marca-500/40 blur-3xl transition group-hover/todo:bg-marca-500/60" />
                  <div aria-hidden className="fondo-grilla absolute inset-0 opacity-30 [--color-grilla:rgb(255_255_255/8%)] [--tam-grilla:22px]" />
                  <Icono nombre="grilla" tamano={26} className="relative mb-auto text-marca-300" />
                  <p className="relative mt-10 font-display text-3xl font-semibold">{total}</p>
                  <p className="relative text-sm text-white/70">productos disponibles</p>
                  <div className="relative mt-4 inline-flex items-center gap-1 text-sm font-medium text-marca-300">
                    Ver catálogo completo <Icono nombre="flecha" tamano={14} />
                  </div>
                </Link>
              </NavigationMenu.Link>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link href={`/${pais}/distribuidores`} className={enlace}>
              Distribuidores
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <div className="absolute top-full left-0 flex justify-center pt-2">
        <NavigationMenu.Viewport className="relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top-left overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl transition-[width,height] duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95" />
      </div>
    </NavigationMenu.Root>
  )
}
