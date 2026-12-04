'use client'

import { motion, useMotionValueEvent, useScroll } from 'motion/react'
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
 * Barra de navegación flotante, en forma de píldora. Al bajar se achica y se vuelve más opaca; al pasar el mouse por
 * los links, un fondo se desliza de uno a otro.
 */
export function Navegacion({ pais, marcas, placeholder, whatsapp, email, telefono }: Props) {
  const { scrollY } = useScroll()
  const [compacta, setCompacta] = useState(false)
  const [sobre, setSobre] = useState<string | null>(null)
  const ruta = usePathname()
  useMotionValueEvent(scrollY, 'change', (y) => setCompacta(y > 40))

  const activo = (clave: string) =>
    clave === 'productos' ? /\/(productos|producto)(\/|$)/.test(ruta) : ruta.includes(`/${clave}`)

  const cotizar = whatsapp ?? (email ? `mailto:${email}` : undefined)

  return (
    <div className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'pointer-events-auto relative mx-auto flex items-center gap-2 rounded-full border pr-2 pl-4 transition-[max-width,height,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-5',
          compacta
            ? 'h-14 max-w-6xl border-zinc-200/80 bg-white/80 shadow-[0_12px_40px_-12px_rgb(17_17_19/25%)] backdrop-blur-2xl backdrop-saturate-150'
            : 'h-16 max-w-7xl border-zinc-200/60 bg-white/70 shadow-[0_8px_30px_-16px_rgb(17_17_19/20%)] backdrop-blur-xl',
        )}
      >
        <Link href={`/${pais}`} aria-label="POWERFIBER, inicio" className="mr-2 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber.webp" alt="POWERFIBER" width={150} height={42} className={cn('w-auto transition-all duration-500', compacta ? 'h-7' : 'h-8')} />
        </Link>

        <nav aria-label="Principal" className="hidden items-center lg:flex" onMouseLeave={() => setSobre(null)}>
          <MegaMenu
            pais={pais}
            marcas={marcas}
            activo={activo('productos')}
            alEntrar={() => setSobre('productos')}
            resaltado={sobre === 'productos'}
          />
          <EnlaceNav href={`/${pais}/distribuidores`} id="distribuidores" sobre={sobre} setSobre={setSobre} activo={activo('distribuidores')}>
            Distribuidores
          </EnlaceNav>
          <EnlaceNav href={`/${pais}/capacitacion`} id="capacitacion" sobre={sobre} setSobre={setSobre} activo={activo('capacitacion')}>
            Capacitación
          </EnlaceNav>
          <EnlaceNav href="/catalogo-powerfiber.pdf" id="catalogo" sobre={sobre} setSobre={setSobre} externo className="hidden xl:inline-flex">
            Catálogo PDF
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
              className="group/cta relative ml-1 hidden h-10 items-center gap-2 overflow-hidden rounded-full bg-grafito pr-4 pl-3.5 text-sm font-medium text-white transition hover:bg-grafito-950 sm:inline-flex"
            >
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
              <span className="flex size-6 items-center justify-center rounded-full bg-whatsapp">
                <Icono nombre="whatsapp" tamano={14} />
              </span>
              Cotizar
            </a>
          )}
          <MenuMovil pais={pais} marcas={marcas} whatsapp={whatsapp} telefono={telefono} />
        </div>
      </motion.header>
    </div>
  )
}

function EnlaceNav({
  href,
  id,
  sobre,
  setSobre,
  activo,
  externo,
  className,
  children,
}: {
  className?: string
  href: string
  id: string
  sobre: string | null
  setSobre: (v: string) => void
  activo?: boolean
  externo?: boolean
  children: ReactNode
}) {
  const clase = cn(
    'relative inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium transition-colors',
    activo ? 'text-marca-600' : 'text-zinc-600 hover:text-grafito',
    className,
  )
  const contenido = (
    <>
      {sobre === id && <motion.span layoutId="nav-resaltado" className="absolute inset-0 -z-10 rounded-full bg-zinc-100" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />}
      {children}
      {externo && <Icono nombre="externo" tamano={14} className="text-zinc-400" />}
      {activo && <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-marca-500" />}
    </>
  )
  return externo ? (
    <a href={href} target="_blank" rel="noopener" className={clase} onMouseEnter={() => setSobre(id)}>
      {contenido}
    </a>
  ) : (
    <Link href={href} className={clase} onMouseEnter={() => setSobre(id)} aria-current={activo ? 'page' : undefined}>
      {contenido}
    </Link>
  )
}
