import Link from 'next/link'
import type { CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import { Aparecer } from './efectos/Aparecer'
import { Icono } from './Icono'
import { TextoPower } from './TextoPower'
import { Boton } from './ui/boton'

/** Banda de cierre de las páginas internas: ayuda para elegir, capacitación y catálogo. */
export function BandaAyuda({ pais, whatsapp, email }: { pais: CodigoPais; whatsapp?: string; email?: string | null }) {
  const t = textos(pais)
  const voseo = pais === 'ar'
  return (
    <section className="contenedor py-16 sm:py-24">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Aparecer className="flex">
          <div className="grano relative isolate flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-grafito-950 p-8 text-white sm:p-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/fotos/productos-mesa.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover opacity-45" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-grafito-950 via-grafito-950/80 to-grafito-950/20" />
            <h2 className="max-w-md text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {voseo ? '¿No encontrás lo que buscás?' : '¿No encuentras lo que buscas?'}
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/65">
              {voseo ? 'Contanos' : 'Cuéntanos'} qué estás armando y nuestro equipo técnico te ayuda a elegir cada componente.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {whatsapp ? (
                <Boton asChild variante="whatsapp" tamano="lg">
                  <a href={whatsapp} target="_blank" rel="noopener">
                    <Icono nombre="whatsapp" tamano={20} /> {t.escribinos}
                  </a>
                </Boton>
              ) : email ? (
                <Boton asChild tamano="lg">
                  <a href={`mailto:${email}`}>
                    <Icono nombre="email" tamano={20} /> {t.escribinos}
                  </a>
                </Boton>
              ) : null}
              <Boton asChild variante="vidrio" tamano="lg">
                <a href="/catalogo-powerfiber.pdf" target="_blank" rel="noopener">
                  <Icono nombre="descarga" tamano={18} /> Catálogo PDF
                </a>
              </Boton>
            </div>
          </div>
        </Aparecer>
        <div className="grid gap-4">
          <Aparecer retraso={0.1} className="flex">
            <Link href={`/${pais}/capacitacion`} className="group relative isolate flex flex-1 items-end overflow-hidden rounded-[2rem] bg-grafito-950 p-6 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/capacitacion/7gFzOxQx7Y4.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-grafito-950/95 via-grafito-950/30 to-transparent" />
              <div className="flex w-full items-center justify-between gap-4 pt-20" data-anima-icono>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-marca-300 uppercase">Capacitación</p>
                  <p className="mt-1 text-xl font-semibold"><TextoPower texto={t.aprende} /></p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-marca-600 transition group-hover:bg-marca-500 group-hover:text-white">
                  <Icono nombre="reproducir" tamano={20} />
                </span>
              </div>
            </Link>
          </Aparecer>
          <Aparecer retraso={0.2} className="flex">
            <Link href={`/${pais}/distribuidores`} className="group flex flex-1 items-center gap-4 rounded-[2rem] border border-zinc-200/80 bg-white p-6 transition hover:border-marca-200 hover:shadow-tarjeta-hover" data-anima-icono>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-marca-50 text-marca-600 transition group-hover:bg-marca-500 group-hover:text-white">
                <Icono nombre="ubicacion" tamano={22} />
              </span>
              <span className="flex-1">
                <span className="block text-lg font-semibold">{t.encontraDistribuidor}</span>
                <span className="text-sm text-zinc-500">Red oficial con stock y soporte</span>
              </span>
              <Icono nombre="flecha" tamano={18} className="text-zinc-300 transition group-hover:translate-x-1 group-hover:text-marca-500" />
            </Link>
          </Aparecer>
        </div>
      </div>
    </section>
  )
}
