import Link from 'next/link'
import type { Pais } from '@/payload-types'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'

export function Pie({ pais, datos }: { pais: CodigoPais; datos: Pais | null }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos)
  return (
    <footer className="pie">
      <div className="contenedor pie__grilla">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={150} height={64} className="pie__logo" />
          <p className="pie__texto">Soluciones para tu ISP: fibra óptica, cableado estructurado y cámaras.</p>
        </div>
        <div>
          <h2 className="pie__titulo">Contacto · {PAISES[pais].nombre}</h2>
          <ul className="pie__lista">
            {datos?.telefono && (
              <li><a href={linkTelefono(datos.telefono)}><Icono nombre="telefono" tamano={16} /> {datos.telefono}</a></li>
            )}
            {wa && (
              <li><a href={wa} target="_blank" rel="noopener"><Icono nombre="whatsapp" tamano={16} /> {t.escribinos} por WhatsApp</a></li>
            )}
            {datos?.email && (
              <li><a href={`mailto:${datos.email}`}><Icono nombre="email" tamano={16} /> {datos.email}</a></li>
            )}
            {!datos?.telefono && !wa && <li className="pie__pendiente">Teléfono y WhatsApp de {PAISES[pais].nombre} a confirmar.</li>}
          </ul>
        </div>
        <div>
          <h2 className="pie__titulo">Sitio</h2>
          <ul className="pie__lista">
            <li><Link href={`/${pais}/productos`}>Productos</Link></li>
            <li><Link href={`/${pais}/distribuidores`}>Distribuidores</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="pie__titulo">Nuestras marcas</h2>
          <div className="pie__marcas">
            {/* eslint-disable @next/next/no-img-element */}
            <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={96} height={41} />
            <img src="/marcas/powerlan-blanco.webp" alt="POWERLAN" width={96} height={41} />
            <img src="/marcas/powercam-blanco.webp" alt="POWERCAM" width={96} height={41} />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </div>
      </div>
      <div className="contenedor pie__legal">© {new Date().getFullYear()} POWERFIBER. Todos los derechos reservados.</div>
    </footer>
  )
}
