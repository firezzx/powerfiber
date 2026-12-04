import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'

const enlace = 'inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white'

export function Pie({ pais, datos, marcas }: { pais: CodigoPais; datos: Pais | null; marcas: MarcaMenu[] }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos)
  return (
    <footer className="relative overflow-hidden bg-grafito-950 text-white">
      <div aria-hidden className="fondo-grilla absolute inset-0 [--color-grilla:rgb(255_255_255/4%)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-marca-500/15 blur-3xl" />
      <div className="contenedor relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={150} height={64} className="h-12 w-auto" />
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Soluciones para tu ISP: fibra óptica, cableado estructurado y cámaras de seguridad, con respaldo de fábrica en {PAISES[pais].nombre}.
          </p>
          <div className="mt-6 flex items-center gap-5 opacity-60">
            {/* eslint-disable @next/next/no-img-element */}
            <img src="/marcas/powerlan-blanco.webp" alt="POWERLAN" width={96} height={41} className="h-7 w-auto" />
            <img src="/marcas/powercam-blanco.webp" alt="POWERCAM" width={96} height={41} className="h-7 w-auto" />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-white/40 uppercase">Contacto · {PAISES[pais].nombre}</h2>
          <ul className="space-y-3">
            {datos?.telefono && (
              <li><a href={linkTelefono(datos.telefono)} className={enlace}><Icono nombre="telefono" tamano={16} /> {datos.telefono}</a></li>
            )}
            {wa && (
              <li><a href={wa} target="_blank" rel="noopener" className={enlace}><Icono nombre="whatsapp" tamano={16} /> {t.escribinos} por WhatsApp</a></li>
            )}
            {datos?.email && (
              <li><a href={`mailto:${datos.email}`} className={enlace}><Icono nombre="email" tamano={16} /> {datos.email}</a></li>
            )}
            {datos?.direccion && (
              <li className="flex items-start gap-2 text-sm text-white/60"><Icono nombre="ubicacion" tamano={16} className="mt-0.5" /> {datos.direccion}</li>
            )}
            {datos?.horario && (
              <li className="flex items-start gap-2 text-sm text-white/60"><Icono nombre="reloj" tamano={16} className="mt-0.5" /> {datos.horario}</li>
            )}
            {!datos?.telefono && !wa && <li className="text-sm text-white/40">Teléfono y WhatsApp de {PAISES[pais].nombre} a confirmar.</li>}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-white/40 uppercase">Productos</h2>
          <ul className="space-y-3">
            {marcas.map((m) => (
              <li key={m.id}>
                <Link href={`/${pais}/productos/${m.categorias[0]?.slug ?? ''}`} className={enlace}>
                  {m.nombre} <span className="text-white/30">{m.cantidad}</span>
                </Link>
              </li>
            ))}
            <li><Link href={`/${pais}/productos`} className={enlace}>Ver todo el catálogo</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-white/40 uppercase">Sitio</h2>
          <ul className="space-y-3">
            <li><Link href={`/${pais}/distribuidores`} className={enlace}>Distribuidores</Link></li>
            {(['ar', 'pe', 'ec'] as const)
              .filter((c) => c !== pais)
              .map((c) => (
                <li key={c}>
                  <Link href={`/${c}`} className={enlace}>
                    {PAISES[c].bandera} POWERFIBER {PAISES[c].nombre}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="contenedor flex flex-col gap-2 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} POWERFIBER. Todos los derechos reservados.</p>
          <p>Fibra óptica · Cableado estructurado · Cámaras HD</p>
        </div>
      </div>
    </footer>
  )
}
