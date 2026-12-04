import type { Metadata } from 'next'
import Link from 'next/link'
import { Bandera } from '@/components/Bandera'
import { linkTelefono, linkWhatsApp } from '@/components/Contacto'
import { Contador } from '@/components/efectos/Contador'
import { TextoRevelado } from '@/components/efectos/TextoRevelado'
import { LogosDistribuidores } from '@/components/portada/LogosDistribuidores'
import { Boton } from '@/components/ui/boton'
import { Aparecer } from '@/components/efectos/Aparecer'
import { TarjetaFoco } from '@/components/efectos/Foco'
import { Icono } from '@/components/Icono'
import { Insignia } from '@/components/ui/insignia'
import { distribuidoresDePais, obtenerPais } from '@/lib/datos'
import { logoDistribuidor, logosDe } from '@/lib/imagenes'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import type { Distribuidore } from '@/payload-types'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { title: 'Distribuidores', alternates: alternativas(pais, '/distribuidores') }
}

const dato = 'flex items-start gap-2.5 text-sm text-zinc-600'
const link = 'break-all transition hover:text-marca-600'

function Tarjeta({ d }: { d: Distribuidore }) {
  const web = d.web ? (d.web.startsWith('http') ? d.web : `https://${d.web}`) : undefined
  const logo = (typeof d.logo === 'object' && d.logo?.url) || logoDistribuidor(d.nombre)
  const iniciales = d.nombre.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return (
    <TarjetaFoco className="group flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-marca-200 hover:shadow-tarjeta-hover">
      {logo && (
        <div className="relative mb-5 flex h-24 items-center justify-center rounded-2xl bg-zinc-50 px-6 transition group-hover:bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={`Logo de ${d.nombre}`} loading="lazy" className="max-h-14 w-auto max-w-full object-contain" />
        </div>
      )}
      <div className="relative flex items-center gap-3">
        {!logo && (
          <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-semibold ${d.tipo === 'master' ? 'bg-gradient-to-br from-marca-500 to-celeste text-white' : 'bg-marca-50 text-marca-700'}`}>
            {iniciales || 'PF'}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-sans text-base font-semibold">{d.nombre}</h3>
          {d.localidad && <p className="truncate text-sm text-zinc-500">{d.localidad}</p>}
        </div>
        {d.tipo === 'master' && <Insignia variante="nuevo" className="shrink-0">Master</Insignia>}
      </div>
      <ul className="relative mt-5 space-y-2.5 border-t border-zinc-100 pt-5">
        {d.direccion && (
          <li className={dato} data-anima-icono><Icono nombre="ubicacion" tamano={16} className="mt-0.5 text-marca-500" /> {d.direccion}</li>
        )}
        {d.telefono && (
          <li className={dato} data-anima-icono><Icono nombre="telefono" tamano={16} className="mt-0.5 text-marca-500" /> <a href={linkTelefono(d.telefono)} className={link}>{d.telefono}</a></li>
        )}
        {d.email && (
          <li className={dato} data-anima-icono><Icono nombre="email" tamano={16} className="mt-0.5 text-marca-500" /> <a href={`mailto:${d.email}`} className={link}>{d.email}</a></li>
        )}
        {web && (
          <li className={dato} data-anima-icono><Icono nombre="web" tamano={16} className="mt-0.5 text-marca-500" /> <a href={web} target="_blank" rel="noopener" className={link}>{d.web?.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></li>
        )}
      </ul>
    </TarjetaFoco>
  )
}

function Grupo({ titulo, lista, master }: { titulo: string; lista: Distribuidore[]; master?: boolean }) {
  if (!lista.length) return null
  return (
    <div className="mt-12 first:mt-0">
      <div className="mb-6 flex items-center gap-3">
        <h2 className="text-2xl font-semibold">{titulo}</h2>
        <Insignia variante={master ? 'nuevo' : 'neutra'}>{lista.length}</Insignia>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((d, i) => (
          <Aparecer key={d.id} retraso={Math.min(i, 6) * 0.05}>
            <Tarjeta d={d} />
          </Aparecer>
        ))}
      </div>
    </div>
  )
}

export default async function PaginaDistribuidores({ params }: Props) {
  const { pais } = await params
  const [lista, datos] = await Promise.all([distribuidoresDePais(pais), obtenerPais(pais)])
  const t = textos(pais)
  const voseo = pais === 'ar'
  const masters = lista.filter((d) => d.tipo === 'master')
  const zonas = new Set(lista.map((d) => d.localidad?.split(',').pop()?.trim()).filter(Boolean)).size
  const foto = pais === 'ar' ? '/img/fotos/obelisco.webp' : '/img/fotos/bobinas.webp'
  const wa = linkWhatsApp(datos, 'Hola, quiero ser distribuidor de POWERFIBER.')
  const sumarse = wa ?? (datos?.email ? `mailto:${datos.email}?subject=${encodeURIComponent('Quiero ser distribuidor')}` : undefined)

  return (
    <>
      <section className="grano relative isolate -mt-[68px] overflow-hidden bg-grafito-950 pt-[68px] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={foto} alt="" className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover opacity-50 lg:w-3/5" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-grafito-950 via-grafito-950/90 to-grafito-950/30" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-grafito-950 to-transparent" />
        <div className="contenedor pt-16 pb-14 sm:pt-24">
          <nav aria-label="Ruta" className="mb-8 flex items-center gap-1.5 text-sm text-white/50">
            <Link href={`/${pais}`} className="hover:text-white">Inicio</Link>
            <Icono nombre="derecha" tamano={14} className="text-white/30" />
            <span className="text-white/80">Distribuidores</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-marca-300 uppercase backdrop-blur" data-anima-icono>
            <Icono nombre="ubicacion" tamano={14} alAparecer /> <Bandera pais={pais} /> Red oficial
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[0.98] font-semibold tracking-[-0.03em] sm:text-7xl">
            <TextoRevelado texto={`Distribuidores en ${PAISES[pais].nombre}`} resaltar={[PAISES[pais].nombre]} retraso={0.1} />
          </h1>
          <Aparecer retraso={0.4}>
            <p className="mt-6 max-w-xl text-lg text-white/60">{t.encontraDistribuidor} oficial de POWERFIBER, POWERLAN y POWERCAM: productos originales, stock y soporte técnico en tu zona.</p>
          </Aparecer>
          {lista.length > 0 && (
            <Aparecer retraso={0.5}>
              <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
                <div>
                  <dd className="font-display text-5xl font-semibold"><Contador valor={lista.length} /></dd>
                  <dt className="mt-1 text-sm text-white/50">distribuidores</dt>
                </div>
                {masters.length > 0 && (
                  <div>
                    <dd className="font-display text-5xl font-semibold"><Contador valor={masters.length} /></dd>
                    <dt className="mt-1 text-sm text-white/50">distribuidores master</dt>
                  </div>
                )}
                {zonas > 1 && (
                  <div>
                    <dd className="font-display text-5xl font-semibold"><Contador valor={zonas} /></dd>
                    <dt className="mt-1 text-sm text-white/50">localidades</dt>
                  </div>
                )}
              </dl>
            </Aparecer>
          )}
          <Aparecer retraso={0.6} className="mt-14">
            <LogosDistribuidores logos={logosDe(lista)} oscuro />
          </Aparecer>
        </div>
      </section>

      <section className="contenedor py-12 sm:py-20">
        <Grupo titulo="Distribuidores master" lista={masters} master />
        <Grupo titulo="Distribuidores" lista={lista.filter((d) => d.tipo !== 'master')} />
        {lista.length === 0 && (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-200 px-6 py-20 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-marca-50 text-marca-500">
              <Icono nombre="usuarios" tamano={26} alAparecer />
            </span>
            <p className="mt-5 text-lg font-medium">Todavía no hay distribuidores cargados para {PAISES[pais].nombre}.</p>
          </div>
        )}
      </section>

      {sumarse && (
        <section className="px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-marca-500 text-white sm:rounded-[2.5rem] lg:grid-cols-2">
            <div className="p-8 sm:p-14">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] tracking-[0.18em] uppercase" data-anima-icono>
                <Icono nombre="usuarios" tamano={14} alAparecer /> Para empresas
              </div>
              <h2 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">{t.sumate}</h2>
              <p className="mt-4 max-w-md text-lg text-white/80">
                {voseo ? '¿Tenés' : '¿Tienes'} un comercio o un ISP y {voseo ? 'querés' : 'quieres'} vender productos POWER? {voseo ? 'Escribinos' : 'Escríbenos'} y te contamos cómo
                trabajar juntos.
              </p>
              <ul className="mt-6 space-y-2 text-white/90">
                {['Productos con respaldo de fábrica', 'Material de capacitación para tu equipo', 'Soporte técnico directo'].map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <Icono nombre="listo" tamano={18} /> {x}
                  </li>
                ))}
              </ul>
              <Boton asChild variante="oscuro" tamano="lg" className="mt-8">
                <a href={sumarse} target={wa ? '_blank' : undefined} rel="noopener">
                  <Icono nombre={wa ? 'whatsapp' : 'email'} tamano={20} /> Quiero ser distribuidor
                </a>
              </Boton>
            </div>
            <div className="relative min-h-72">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/fotos/productos-mesa.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-marca-500 via-marca-500/20 to-transparent" />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
