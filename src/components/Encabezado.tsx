import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { Buscador } from './Buscador'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { EncabezadoFijo } from './EncabezadoFijo'
import { Icono } from './Icono'
import { MegaMenu } from './MegaMenu'
import { MenuMovil } from './MenuMovil'
import { SelectorPais } from './SelectorPais'
import { Boton } from './ui/boton'

export function Encabezado({ pais, datos, marcas }: { pais: CodigoPais; datos: Pais | null; marcas: MarcaMenu[] }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos, 'Hola, quiero hacer una consulta.')
  const total = marcas.reduce((s, m) => s + m.cantidad, 0)
  return (
    <>
      <div className="bg-grafito-950 text-xs text-white/70">
        <div className="contenedor flex h-9 items-center justify-between gap-4">
          <p className="truncate">
            <span className="mr-1.5">{PAISES[pais].bandera}</span>
            Estás viendo el sitio de <strong className="font-semibold text-white">{PAISES[pais].nombre}</strong>
          </p>
          <div className="flex items-center gap-1">
            {datos?.telefono && (
              <a href={linkTelefono(datos.telefono)} className="hidden h-8 items-center gap-1.5 rounded-full px-2.5 transition hover:bg-white/10 hover:text-white sm:inline-flex">
                <Icono nombre="telefono" tamano={14} /> {datos.telefono}
              </a>
            )}
            {datos?.email && (
              <a href={`mailto:${datos.email}`} className="hidden h-8 items-center gap-1.5 rounded-full px-2.5 transition hover:bg-white/10 hover:text-white md:inline-flex">
                <Icono nombre="email" tamano={14} /> {datos.email}
              </a>
            )}
            <SelectorPais actual={pais} oscuro />
          </div>
        </div>
      </div>
      <EncabezadoFijo>
        <header className="contenedor flex h-16 items-center gap-4 lg:h-[72px]">
          <Link href={`/${pais}`} aria-label="POWERFIBER, inicio" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marcas/powerfiber.webp" alt="POWERFIBER" width={150} height={42} className="h-8 w-auto lg:h-9" />
          </Link>
          <MegaMenu pais={pais} marcas={marcas} total={total} />
          <div className="flex flex-1 justify-end">
            <Buscador pais={pais} placeholder={t.busca} />
          </div>
          <div className="flex items-center gap-1">
            {wa && (
              <Boton asChild variante="whatsapp" tamano="sm" className="hidden sm:inline-flex">
                <a href={wa} target="_blank" rel="noopener">
                  <Icono nombre="whatsapp" tamano={18} /> WhatsApp
                </a>
              </Boton>
            )}
            <MenuMovil
              pais={pais}
              marcas={marcas}
              whatsapp={wa}
              telefono={datos?.telefono ? { texto: datos.telefono, link: linkTelefono(datos.telefono)! } : undefined}
            />
          </div>
        </header>
      </EncabezadoFijo>
    </>
  )
}
