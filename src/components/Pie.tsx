import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'

const enlace = 'inline-flex items-center gap-2 text-[15px] text-zinc-500 transition hover:text-grafito'
const titulo = 'mb-5 font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase'

export function Pie({ pais, datos, marcas }: { pais: CodigoPais; datos: Pais | null; marcas: MarcaMenu[] }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos)
  return (
    <footer className="relative overflow-hidden bg-white">
      <div className="contenedor grid gap-12 pt-20 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber.webp" alt="POWERFIBER" width={150} height={42} className="h-9 w-auto" />
          <p className="mt-5 leading-relaxed text-zinc-500">
            Soluciones para tu ISP: fibra óptica, cableado estructurado y cámaras de seguridad, con respaldo de fábrica en {PAISES[pais].nombre}.
          </p>
          <div className="mt-6 flex gap-2">
            {CODIGOS_PAIS.map((c) => (
              <Link
                key={c}
                href={`/${c}`}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm transition ${c === pais ? 'border-marca-300 bg-marca-50 text-marca-700' : 'border-zinc-200 text-zinc-500 hover:border-zinc-300 hover:text-grafito'}`}
              >
                {PAISES[c].bandera} {PAISES[c].iso}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className={titulo}>Contacto</h2>
          <ul className="space-y-3">
            {datos?.telefono && (
              <li><a href={linkTelefono(datos.telefono)} className={enlace}><Icono nombre="telefono" tamano={16} /> {datos.telefono}</a></li>
            )}
            {wa && (
              <li><a href={wa} target="_blank" rel="noopener" className={enlace}><Icono nombre="whatsapp" tamano={16} /> WhatsApp</a></li>
            )}
            {datos?.email && (
              <li><a href={`mailto:${datos.email}`} className={enlace}><Icono nombre="email" tamano={16} /> {datos.email}</a></li>
            )}
            {datos?.direccion && (
              <li className="flex items-start gap-2 text-[15px] text-zinc-500"><Icono nombre="ubicacion" tamano={16} className="mt-1" /> {datos.direccion}</li>
            )}
            {datos?.horario && (
              <li className="flex items-start gap-2 text-[15px] text-zinc-500"><Icono nombre="reloj" tamano={16} className="mt-1" /> {datos.horario}</li>
            )}
            {!datos?.telefono && !wa && <li className="text-sm text-zinc-400">{t.escribinos} a nuestro email.</li>}
          </ul>
        </div>
        <div>
          <h2 className={titulo}>Productos</h2>
          <ul className="space-y-3">
            {marcas.map((m) => (
              <li key={m.id}>
                <Link href={`/${pais}/productos/${m.categorias[0]?.slug ?? ''}`} className={enlace}>
                  {m.nombre} <span className="font-mono text-xs text-zinc-300">{m.cantidad}</span>
                </Link>
              </li>
            ))}
            <li><Link href={`/${pais}/productos`} className={enlace}>Todo el catálogo</Link></li>
            <li><a href="/catalogo-powerfiber.pdf" target="_blank" rel="noopener" className={enlace}>Catálogo PDF <Icono nombre="externo" tamano={14} /></a></li>
          </ul>
        </div>
        <div>
          <h2 className={titulo}>Empresa</h2>
          <ul className="space-y-3">
            <li><Link href={`/${pais}/distribuidores`} className={enlace}>Distribuidores</Link></li>
            <li><a href="https://app.power-fiber.net/" target="_blank" rel="noopener" className={enlace}>App POWERFIBER <Icono nombre="externo" tamano={14} /></a></li>
            <li><a href="https://www.instagram.com/powerfiber_/" target="_blank" rel="noopener" className={enlace}>Instagram <Icono nombre="externo" tamano={14} /></a></li>
          </ul>
        </div>
      </div>
      <div className="contenedor flex flex-col gap-2 border-t border-zinc-100 py-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} POWERFIBER. Todos los derechos reservados.</p>
        <p className="font-mono">Fibra óptica · Cableado estructurado · Cámaras HD</p>
      </div>
      <div aria-hidden className="pointer-events-none -mb-[3vw] select-none px-2 text-center font-display text-[17.5vw] leading-[0.8] font-bold tracking-[-0.06em] text-transparent [background:linear-gradient(to_bottom,rgb(0_152_218/16%),rgb(0_152_218/0%)_85%)] [background-clip:text]">
        POWER
      </div>
    </footer>
  )
}
