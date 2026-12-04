import Link from 'next/link'
import type { MarcaMenu } from '@/lib/catalogo'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { REDES } from '@/lib/redes'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Bandera } from './Bandera'
import { Icono } from './Icono'

const enlace = 'group/e inline-flex items-center gap-2 text-[15px] text-white/55 transition hover:text-white'
const titulo = 'mb-5 font-mono text-[11px] tracking-[0.2em] text-white/35 uppercase'

export function Pie({ pais, datos, marcas }: { pais: CodigoPais; datos: Pais | null; marcas: MarcaMenu[] }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos)
  const categorias = marcas
    .flatMap((m) => m.categorias)
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 7)
  return (
    <footer className="grano relative isolate overflow-hidden bg-grafito-950 text-white">
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-marca-500/15 blur-[120px]" />
      <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [--color-grilla:rgb(255_255_255/4%)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="contenedor grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={170} height={48} className="h-10 w-auto" />
          <p className="mt-6 leading-relaxed text-white/55">
            Soluciones para tu ISP: fibra óptica, cableado estructurado y cámaras de seguridad, con respaldo de fábrica en {PAISES[pais].nombre}.
          </p>
          <div className="mt-6 flex gap-2">
            {REDES.map((r) => (
              <a
                key={r.nombre}
                href={r.href}
                target="_blank"
                rel="noopener"
                aria-label={r.nombre}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:-translate-y-0.5 hover:border-marca-400/60 hover:bg-marca-500 hover:text-white"
              >
                <Icono nombre={r.icono} tamano={18} />
              </a>
            ))}
          </div>
          <div className="mt-8">
            <p className={titulo}>País</p>
            <div className="flex gap-2">
              {CODIGOS_PAIS.map((c) => (
                <Link
                  key={c}
                  href={`/${c}`}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm transition ${c === pais ? 'border-marca-400/50 bg-marca-500/15 text-white' : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white'}`}
                >
                  <Bandera pais={c} /> {PAISES[c].nombre}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className={titulo}>Productos</h2>
          <ul className="space-y-3">
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link href={`/${pais}/productos/${c.slug}`} className={enlace}>
                  {c.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${pais}/productos`} className={`${enlace} text-marca-300`}>
                Ver todo <Icono nombre="flecha" tamano={14} />
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={titulo}>Empresa</h2>
          <ul className="space-y-3">
            {marcas.map((m) => (
              <li key={m.id}>
                <Link href={`/${pais}/productos/${m.categorias[0]?.slug ?? ''}`} className={enlace}>
                  {m.nombre} <span className="font-mono text-xs text-white/25">{m.cantidad}</span>
                </Link>
              </li>
            ))}
            <li><Link href={`/${pais}/distribuidores`} className={enlace}>Distribuidores</Link></li>
            <li><Link href={`/${pais}/capacitacion`} className={enlace}>Capacitación y videos</Link></li>
            <li><a href="/catalogo-powerfiber.pdf" target="_blank" rel="noopener" className={enlace}>Catálogo PDF <Icono nombre="externo" tamano={14} /></a></li>
            <li><a href="https://app.power-fiber.net/" target="_blank" rel="noopener" className={enlace}>App POWERFIBER <Icono nombre="externo" tamano={14} /></a></li>
          </ul>
        </div>

        <div>
          <h2 className={titulo}>Contacto</h2>
          <ul className="space-y-3">
            {datos?.telefono && (
              <li><a href={linkTelefono(datos.telefono)} className={enlace}><Icono nombre="telefono" tamano={16} /> {datos.telefono}</a></li>
            )}
            {datos?.email && (
              <li><a href={`mailto:${datos.email}`} className={`${enlace} break-all`}><Icono nombre="email" tamano={16} /> {datos.email}</a></li>
            )}
            {datos?.direccion && (
              <li className="flex items-start gap-2 text-[15px] text-white/55"><Icono nombre="ubicacion" tamano={16} className="mt-1 shrink-0" /> {datos.direccion}</li>
            )}
            {datos?.horario && (
              <li className="flex items-start gap-2 text-[15px] text-white/55"><Icono nombre="reloj" tamano={16} className="mt-1 shrink-0" /> {datos.horario}</li>
            )}
          </ul>
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-whatsapp/50 hover:bg-whatsapp/10"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-whatsapp text-white">
                <Icono nombre="whatsapp" tamano={20} />
              </span>
              <span>
                <span className="block font-medium">{t.escribinos} por WhatsApp</span>
                <span className="text-sm text-white/45">Cotizaciones y asesoramiento técnico</span>
              </span>
            </a>
          ) : (
            !datos?.telefono && <p className="mt-4 text-sm text-white/40">{t.escribinos} a nuestro email.</p>
          )}
        </div>
      </div>

      <div className="contenedor flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} POWERFIBER. Todos los derechos reservados.</p>
        <p className="font-mono">Fibra óptica · Cableado estructurado · Cámaras HD</p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none -mb-[1.5vw] select-none overflow-hidden px-2 text-center font-power text-[14.5vw] leading-[1.3] tracking-[0.02em] whitespace-nowrap bg-gradient-to-b from-white/[0.13] via-marca-400/[0.06] to-transparent bg-clip-text text-transparent"
      >
        POWER
      </div>
    </footer>
  )
}
