'use client'

import { useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Buscador } from './Buscador'
import { Icono } from './Icono'
import { MegaMenu } from './MegaMenu'
import { claseEnlace, PuntoActivo, Resaltado } from './PartesNav'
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

/** Páginas que arrancan con una portada oscura: ahí la barra empieza transparente, con texto blanco. */
const CON_PORTADA_OSCURA = /^\/(ar|pe|ec)(\/(capacitacion|distribuidores))?\/?$/

/**
 * Barra flotante de vidrio: logo a la izquierda, links al centro (un resaltado se desliza de uno a otro al pasar el
 * mouse) y buscador, país y cotizar a la derecha. Sobre una portada oscura empieza transparente y al bajar se vuelve
 * blanca, con sombra.
 */
export function Navegacion({ pais, marcas, placeholder, whatsapp, email, telefono }: Props) {
  const { scrollY } = useScroll()
  const [bajo, setBajo] = useState(false)
  const [sobre, setSobre] = useState<string | null>(null)
  const ruta = usePathname()
  useMotionValueEvent(scrollY, 'change', (y) => setBajo(y > 24))

  const oscuro = CON_PORTADA_OSCURA.test(ruta) && !bajo
  const activo = (clave: string) =>
    clave === 'productos' ? /\/(productos|producto)(\/|$)/.test(ruta) : ruta.includes(`/${clave}`)
  const cotizar = whatsapp ?? (email ? `mailto:${email}` : undefined)

  return (
    <div className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <header
        className={cn(
          'pointer-events-auto relative mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto] items-center rounded-2xl border pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-500 lg:grid-cols-[1fr_auto_1fr]',
          oscuro
            ? 'border-white/10 bg-white/[0.06] backdrop-blur-md'
            : bajo
              ? 'border-zinc-200/80 bg-white/80 shadow-[0_12px_40px_-14px_rgb(17_17_19/22%)] backdrop-blur-2xl backdrop-saturate-150'
              : 'border-zinc-200/70 bg-white/70 backdrop-blur-xl',
        )}
      >
        {/* Logo en blanco sobre la portada oscura y en gris oscuro cuando la barra es blanca (cambia con un fundido). */}
        <Link href={`/${pais}`} aria-label="POWERFIBER, inicio" className="relative grid shrink-0 justify-self-start">
          {/* eslint-disable @next/next/no-img-element */}
          <img
            src="/marcas/powerfiber-texto.webp"
            alt="POWERFIBER"
            width={594}
            height={72}
            className={cn('col-start-1 row-start-1 h-[18px] w-auto transition-opacity duration-500 sm:h-5', oscuro && 'opacity-0')}
          />
          <img
            src="/marcas/powerfiber-texto-blanco.webp"
            alt=""
            aria-hidden
            width={594}
            height={72}
            className={cn('col-start-1 row-start-1 h-[18px] w-auto transition-opacity duration-500 sm:h-5', !oscuro && 'opacity-0')}
          />
          {/* eslint-enable @next/next/no-img-element */}
        </Link>

        <nav aria-label="Principal" className="hidden items-center lg:flex" onMouseLeave={() => setSobre(null)}>
          <MegaMenu
            pais={pais}
            marcas={marcas}
            activo={activo('productos')}
            oscuro={oscuro}
            resaltado={sobre === 'productos'}
            alEntrar={() => setSobre('productos')}
          />
          {[
            { id: 'distribuidores', texto: 'Distribuidores' },
            { id: 'capacitacion', texto: 'Capacitación' },
          ].map((l) => (
            <Link
              key={l.id}
              href={`/${pais}/${l.id}`}
              onMouseEnter={() => setSobre(l.id)}
              aria-current={activo(l.id) ? 'page' : undefined}
              className={claseEnlace(oscuro, activo(l.id))}
            >
              {sobre === l.id && <Resaltado oscuro={oscuro} />}
              <span className="relative">{l.texto}</span>
              {activo(l.id) && <PuntoActivo />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <Buscador pais={pais} placeholder={placeholder} oscuro={oscuro} />
          <SelectorPais actual={pais} compacto oscuro={oscuro} className="hidden sm:inline-flex" />
          {cotizar && (
            <a
              href={cotizar}
              target={whatsapp ? '_blank' : undefined}
              rel="noopener"
              className="group/cta ml-1 hidden h-10 items-center gap-1.5 rounded-xl bg-marca-500 pr-3.5 pl-4 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_22px_-8px_rgb(0_152_218/0.75)] transition hover:bg-marca-400 sm:inline-flex"
            >
              Cotizar
              <Icono nombre="flecha" tamano={15} className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
            </a>
          )}
          <MenuMovil pais={pais} marcas={marcas} whatsapp={whatsapp} telefono={telefono} oscuro={oscuro} />
        </div>
      </header>
    </div>
  )
}
