import Link from 'next/link'
import type { Pais } from '@/payload-types'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'
import { SelectorPais } from './SelectorPais'

export function Encabezado({ pais, datos }: { pais: CodigoPais; datos: Pais | null }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos, 'Hola, quiero hacer una consulta.')
  return (
    <header className="encabezado">
      <div className="barra-superior">
        <div className="contenedor barra-superior__interior">
          <p className="barra-superior__pais">
            Estás viendo el sitio de <strong>{PAISES[pais].nombre}</strong>
          </p>
          <div className="barra-superior__acciones">
            {datos?.telefono && (
              <a href={linkTelefono(datos.telefono)} className="barra-superior__link">
                <Icono nombre="telefono" tamano={15} /> {datos.telefono}
              </a>
            )}
            <SelectorPais actual={pais} />
          </div>
        </div>
      </div>
      <div className="contenedor encabezado__principal">
        <Link href={`/${pais}`} className="logo" aria-label="POWERFIBER, inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber.webp" alt="POWERFIBER" width={160} height={45} />
        </Link>
        <nav className="menu" aria-label="Principal">
          <Link href={`/${pais}/productos`}>Productos</Link>
          <Link href={`/${pais}/distribuidores`}>Distribuidores</Link>
        </nav>
        <form action={`/${pais}/productos`} className="buscador" role="search" data-anima-icono>
          <Icono nombre="buscar" tamano={18} className="buscador__icono" />
          <input type="search" name="q" placeholder={t.busca} aria-label={t.busca} />
        </form>
        {wa && (
          <a href={wa} className="boton boton--whatsapp boton--chico" target="_blank" rel="noopener">
            <Icono nombre="whatsapp" /> <span>WhatsApp</span>
          </a>
        )}
      </div>
    </header>
  )
}
