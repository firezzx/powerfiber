import type { Metadata } from 'next'
import Link from 'next/link'
import { GrillaVideos, VideosDestacados } from '@/components/capacitacion/Videos'
import { linkWhatsApp } from '@/components/Contacto'
import { Aparecer } from '@/components/efectos/Aparecer'
import { TextoRevelado } from '@/components/efectos/TextoRevelado'
import { Icono } from '@/components/Icono'
import { TituloSeccion } from '@/components/portada/TituloSeccion'
import { Boton } from '@/components/ui/boton'
import { CANAL_YOUTUBE, TEMAS, VIDEOS } from '@/lib/capacitacion'
import { obtenerPais } from '@/lib/datos'
import type { CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return {
    title: 'Capacitación y videos',
    description: 'Tutoriales y webinars de POWERFIBER sobre cajas NAP, racks, conectores, fibra óptica y herramientas.',
    alternates: alternativas(pais, '/capacitacion'),
  }
}

export default async function PaginaCapacitacion({ params }: Props) {
  const { pais } = await params
  const t = textos(pais)
  const datos = await obtenerPais(pais)
  const wa = linkWhatsApp(datos, 'Hola, quiero consultar por capacitaciones.')
  const voseo = pais === 'ar'

  return (
    <>
      <section className="grano relative isolate -mt-[76px] overflow-hidden bg-grafito-950 pt-[76px] text-white">
        <div aria-hidden className="absolute -top-20 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-marca-500/25 blur-[140px]" />
        <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [--color-grilla:rgb(255_255_255/5%)] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="contenedor pt-16 pb-20 sm:pt-24 sm:pb-28">
          <nav aria-label="Ruta" className="mb-8 flex items-center gap-1.5 text-sm text-white/50">
            <Link href={`/${pais}`} className="hover:text-white">Inicio</Link>
            <Icono nombre="derecha" tamano={14} className="text-white/30" />
            <span className="text-white/80">Capacitación</span>
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-marca-300 uppercase" data-anima-icono>
                <Icono nombre="capacitacion" tamano={14} alAparecer /> {VIDEOS.length} videos gratuitos
              </div>
              <h1 className="mt-6 text-5xl leading-[0.98] font-semibold tracking-[-0.03em] sm:text-7xl">
                <TextoRevelado texto={t.aprende} resaltar={['POWER']} retraso={0.1} />
              </h1>
              <Aparecer retraso={0.4}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
                  Tutoriales, guías de armado y webinars del equipo técnico de POWERFIBER. {voseo ? 'Aprendé' : 'Aprende'} a instalar cajas NAP, armar racks, conectorizar y
                  elegir cada componente de tu red.
                </p>
              </Aparecer>
              <Aparecer retraso={0.5} className="mt-8 flex flex-wrap gap-3">
                <Boton asChild tamano="lg">
                  <a href="#videos">
                    {t.verVideos} <Icono nombre="flecha" tamano={18} />
                  </a>
                </Boton>
                <Boton asChild variante="vidrio" tamano="lg">
                  <a href={CANAL_YOUTUBE} target="_blank" rel="noopener">
                    <Icono nombre="youtube" tamano={18} /> {voseo ? 'Suscribite al canal' : 'Suscríbete al canal'}
                  </a>
                </Boton>
              </Aparecer>
            </div>
            <Aparecer retraso={0.3}>
              <ul className="grid grid-cols-2 gap-3">
                {Object.entries(TEMAS).map(([clave, nombre]) => (
                  <li key={clave} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <p className="font-display text-3xl font-semibold">{VIDEOS.filter((v) => v.tema === clave).length}</p>
                    <p className="mt-1 text-sm text-white/55">{nombre}</p>
                  </li>
                ))}
                <li className="rounded-2xl bg-marca-500 p-4">
                  <p className="font-display text-3xl font-semibold">{VIDEOS.length}</p>
                  <p className="mt-1 text-sm text-white/80">en total</p>
                </li>
              </ul>
            </Aparecer>
          </div>
          <Aparecer retraso={0.2} className="mt-16">
            <VideosDestacados videos={VIDEOS.filter((v) => v.destacado)} />
          </Aparecer>
        </div>
      </section>

      <section id="videos" className="contenedor scroll-mt-28 py-20 sm:py-28">
        <TituloSeccion etiqueta="Biblioteca" icono="reproducir" titulo="Todos los videos" resaltar={['videos']} bajada={voseo ? 'Filtrá por tema y reproducilos acá mismo.' : 'Filtra por tema y reprodúcelos aquí mismo.'} className="mb-10" />
        <GrillaVideos videos={VIDEOS} />
      </section>

      <section className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-marca-500 text-white sm:rounded-[2.5rem] lg:grid-cols-2">
          <div className="p-8 sm:p-14">
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">{voseo ? '¿Querés' : '¿Quieres'} una capacitación para tu equipo?</h2>
            <p className="mt-4 max-w-md text-lg text-white/80">
              {voseo ? 'Contanos' : 'Cuéntanos'} qué necesita aprender tu equipo y te avisamos las próximas fechas de webinars y capacitaciones.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa && (
                <Boton asChild variante="oscuro" tamano="lg">
                  <a href={wa} target="_blank" rel="noopener">
                    <Icono nombre="whatsapp" tamano={20} /> {t.escribinos}
                  </a>
                </Boton>
              )}
              <Boton asChild variante="vidrio" tamano="lg">
                <Link href={`/${pais}/productos`}>
                  {t.verCatalogo} <Icono nombre="flecha" tamano={18} />
                </Link>
              </Boton>
            </div>
          </div>
          <div className="relative min-h-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/fotos/stand.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-marca-500 via-marca-500/20 to-transparent lg:via-marca-500/10" />
          </div>
        </div>
      </section>
    </>
  )
}
