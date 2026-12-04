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
 * Barra de navegación a todo el ancho, fija arriba: logo, tres links y, a la derecha, buscador, país y cotizar. El link
 * de la sección actual queda en azul con una línea abajo. Al bajar solo suma una sombra.
 */
export function Navegacion({ pais, marcas, placeholder, whatsapp, email, telefono }: Props) {
  const { scrollY } = useScroll()
  const [conSombra, setConSombra] = useState(false)
  const ruta = usePathname()
  useMotionValueEvent(scrollY, 'change', (y) => setConSombra(y > 8))

  const activo = (clave: string) =>
    clave === 'productos' ? /\/(productos|producto)(\/|$)/.test(ruta) : ruta.includes(`/${clave}`)

  const cotizar = whatsapp ?? (email ? `mailto:${email}` : undefined)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-white/90 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-300',
        conSombra ? 'border-zinc-200 shadow-[0_8px_24px_-16px_rgb(17_17_19/25%)]' : 'border-zinc-200/70',
      )}
    >
      <div className="contenedor relative flex h-16 items-center gap-2">
        <Link href={`/${pais}`} aria-label="POWERFIBER, inicio" className="mr-6 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber.webp" alt="POWERFIBER" width={150} height={42} className="h-7 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden h-full items-center gap-1 lg:flex">
          <MegaMenu pais={pais} marcas={marcas} activo={activo('productos')} />
          <EnlaceNav href={`/${pais}/distribuidores`} activo={activo('distribuidores')}>
            Distribuidores
          </EnlaceNav>
          <EnlaceNav href={`/${pais}/capacitacion`} activo={activo('capacitacion')}>
            Capacitación
          </EnlaceNav>
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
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
      </div>
    </header>
  )
}

function EnlaceNav({ href, activo, children }: { href: string; activo?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={activo ? 'page' : undefined}
      className={cn(
        'relative inline-flex h-10 items-center rounded-full px-3.5 text-[15px] font-medium transition-colors hover:bg-zinc-100',
        activo ? 'text-marca-600' : 'text-zinc-600 hover:text-grafito',
      )}
    >
      {children}
      {activo && <span aria-hidden className="absolute inset-x-3.5 -bottom-3 h-0.5 rounded-full bg-marca-500" />}
    </Link>
  )
}
