'use client'

import { useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Buscador } from './Buscador'
import { Icono } from './Icono'
import { MegaMenu } from './MegaMenu'
import { MenuMovil } from './MenuMovil'
import { SelectorPais } from './SelectorPais'

type Props = {
  pais: CodigoPais
  marcas: MarcaMenu[]
  placeholder: string
  whatsapp?: string
  email?: string
  telefono?: { texto: string; link: string }
}

/**
 * Barra de navegación flotante, en forma de píldora: logo, tres links y, a la derecha, buscador, país y cotizar. Al
 * bajar solo suma una sombra.
 */
export function Navegacion({ pais, marcas, placeholder, whatsapp, email, telefono }: Props) {
  const { scrollY } = useScroll()
  const [conSombra, setConSombra] = useState(false)
  const ruta = usePathname()
  useMotionValueEvent(scrollY, 'change', (y) => setConSombra(y > 40))

  const activo = (clave: string) =>
    clave === 'productos' ? /\/(productos|producto)(\/|$)/.test(ruta) : ruta.includes(`/${clave}`)

  const cotizar = whatsapp ?? (email ? `mailto:${email}` : undefined)

  return (
    <div className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <header
        className={cn(
          'pointer-events-auto relative mx-auto flex h-14 max-w-7xl items-center gap-2 rounded-full border bg-white/85 pr-2 pl-5 backdrop-blur-xl transition-shadow duration-300',
          conSombra
            ? 'border-zinc-200 shadow-[0_10px_30px_-14px_rgb(17_17_19/25%)]'
            : 'border-zinc-200/70',
        )}
      >
        <Link href={`/${pais}`} aria-label="POWERFIBER, inicio" className="mr-4 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/marcas/powerfiber.webp"
            alt="POWERFIBER"
            width={150}
            height={42}
            className="h-7 w-auto"
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center lg:flex">
          <MegaMenu pais={pais} marcas={marcas} activo={activo('productos')} />
          <EnlaceNav href={`/${pais}/distribuidores`} activo={activo('distribuidores')}>
            Distribuidores
          </EnlaceNav>
          <EnlaceNav href={`/${pais}/capacitacion`} activo={activo('capacitacion')}>
            Capacitación
          </EnlaceNav>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Buscador pais={pais} placeholder={placeholder} />
          <SelectorPais actual={pais} compacto className="hidden sm:inline-flex" />
          {cotizar && (
            <a
              href={cotizar}
              target={whatsapp ? '_blank' : undefined}
              rel="noopener"
              className="ml-1 hidden h-10 items-center gap-2 rounded-full bg-marca-500 px-4 text-sm font-medium text-white transition hover:bg-marca-600 sm:inline-flex"
            >
              <Icono nombre="whatsapp" tamano={16} />
              Cotizar
            </a>
          )}
          <MenuMovil pais={pais} marcas={marcas} whatsapp={whatsapp} telefono={telefono} />
        </div>
      </header>
    </div>
  )
}

function EnlaceNav({
  href,
  activo,
  children,
}: {
  href: string
  activo?: boolean
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={activo ? 'page' : undefined}
      className={cn(
        'inline-flex h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors hover:bg-zinc-100',
        activo ? 'text-marca-600' : 'text-zinc-600 hover:text-grafito',
      )}
    >
      {children}
    </Link>
  )
}
