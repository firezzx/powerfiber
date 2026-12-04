'use client'

import Link from 'next/link'
import { NavigationMenu } from 'radix-ui'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Icono } from './Icono'

/**
 * "Productos" despliega una lista simple: una columna por marca con sus categorías y cuántos productos tiene cada una
 * en el país. Abajo, el acceso a todo el catálogo y al PDF.
 */
export function MegaMenu({
  pais,
  marcas,
  activo,
}: {
  pais: CodigoPais
  marcas: MarcaMenu[]
  activo: boolean
}) {
  const total = marcas.reduce((s, m) => s + m.cantidad, 0)
  const columnas = marcas.map((m) => (m.categorias.length > 8 ? '2.2fr' : '1fr')).join(' ')

  return (
    <NavigationMenu.Root delayDuration={60}>
      <NavigationMenu.List className="flex items-center">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(
              'group relative inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium transition-colors outline-none hover:bg-zinc-100 data-[state=open]:bg-zinc-100',
              activo
                ? 'text-marca-600'
                : 'text-zinc-600 hover:text-grafito data-[state=open]:text-grafito',
            )}
          >
            Productos
            <Icono
              nombre="desplegar"
              tamano={14}
              className="text-zinc-400 transition-transform duration-300 group-data-[state=open]:rotate-180"
            />
            {activo && <span aria-hidden className="absolute inset-x-3.5 -bottom-3 h-0.5 rounded-full bg-marca-500" />}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="w-[min(880px,calc(100vw-3rem))] data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in">
            <div
              className="grid gap-8 p-7"
              style={{ gridTemplateColumns: columnas }}
              data-lenis-prevent
            >
              {marcas.map((m) => (
                <div key={m.id}>
                  <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-zinc-100 pb-3">
                    <span className="font-power text-[9.5px] tracking-[0.05em] text-grafito">
                      {m.nombre}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{m.cantidad}</span>
                  </div>
                  <ul
                    className={cn('gap-x-6', m.categorias.length > 8 ? 'grid grid-cols-2' : 'grid')}
                  >
                    {m.categorias.map((c) => (
                      <li key={c.slug}>
                        <NavigationMenu.Link asChild>
                          <Link
                            href={`/${pais}/productos/${c.slug}`}
                            className="group/cat -mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-[14px] text-zinc-700 transition hover:bg-marca-50 hover:text-marca-700"
                          >
                            <span className="truncate">{c.nombre}</span>
                            <span className="font-mono text-[11px] text-zinc-300 transition group-hover/cat:text-marca-500">
                              {c.cantidad}
                            </span>
                          </Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-zinc-100 bg-zinc-50/80 px-7 py-4">
              <NavigationMenu.Link asChild>
                <Link
                  href={`/${pais}/productos`}
                  className="group/todo inline-flex items-center gap-2 text-sm font-medium text-grafito transition hover:text-marca-600"
                >
                  Ver todo el catálogo
                  <span className="rounded-full bg-marca-500 px-2 py-0.5 font-mono text-[11px] text-white">
                    {total}
                  </span>
                  <Icono
                    nombre="flecha"
                    tamano={15}
                    className="transition-transform group-hover/todo:translate-x-0.5"
                  />
                </Link>
              </NavigationMenu.Link>
              <a
                href="/catalogo-powerfiber.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-marca-600"
              >
                <Icono nombre="descarga" tamano={15} />
                {pais === 'ar' ? 'Descargá' : 'Descarga'} el catálogo PDF
              </a>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <div className="absolute top-full left-1/2 -translate-x-1/2">
        <NavigationMenu.Viewport className="relative mt-3 h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_24px_60px_-20px_rgb(17_17_19/30%)] transition-[width,height] duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1" />
      </div>
    </NavigationMenu.Root>
  )
}
