import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { BandaAyuda } from '@/components/BandaAyuda'
import { GrillaVideos } from '@/components/capacitacion/Videos'
import { linkWhatsApp } from '@/components/Contacto'
import { TituloSeccion } from '@/components/portada/TituloSeccion'
import { videosDeCategorias } from '@/lib/capacitacion'
import { Aparecer } from '@/components/efectos/Aparecer'
import { Icono, type NombreIcono } from '@/components/Icono'
import { TarjetaProducto } from '@/components/TarjetaProducto'
import { Boton } from '@/components/ui/boton'
import { Carrusel } from '@/components/ui/carrusel'
import { Insignia } from '@/components/ui/insignia'
import { ContenidoPestana, ListaPestanas, Pestana, Pestanas } from '@/components/ui/pestanas'
import {
  obtenerPais,
  productoPorSlug,
  productoPorSlugAnterior,
  productosDePais,
  todosLosSlugs,
} from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { paisesDisponibles, productoEnPais } from '@/lib/producto'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { BarraCotizar } from './BarraCotizar'
import { Compartir } from './Compartir'
import { CopiarModelo } from './CopiarModelo'
import { Galeria } from './Galeria'

const GARANTIAS: { icono: NombreIcono; texto: string }[] = [
  { icono: 'garantia', texto: 'Garantía de fábrica' },
  { icono: 'soporte', texto: 'Soporte técnico' },
  { icono: 'logistica', texto: 'Envíos a todo el país' },
]

type Props = { params: Promise<{ pais: CodigoPais; slug: string }> }

export async function generateStaticParams() {
  const slugs = await todosLosSlugs()
  return CODIGOS_PAIS.flatMap((pais) => slugs.map((slug) => ({ pais, slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais, slug } = await params
  const p = await productoPorSlug(slug)
  if (!p) return {}
  const v = productoEnPais(p, pais)
  const disponibles = paisesDisponibles(p)
  const imagen = v.imagenes[0]?.src
  return {
    title: `${v.nombre} (${p.modelo})`,
    description: p.descripcion?.slice(0, 160),
    alternates: alternativas(pais, `/producto/${slug}`, disponibles),
    // La versión de un país donde no se vende no compite en Google con las demás.
    robots: v.disponible ? undefined : { index: false, follow: true },
    openGraph: imagen ? { images: [imagen] } : undefined,
  }
}

export default async function PaginaProducto({ params }: Props) {
  const { pais, slug } = await params
  const p = await productoPorSlug(slug)
  if (!p) {
    const anterior = await productoPorSlugAnterior(slug)
    if (anterior) permanentRedirect(`/${pais}/producto/${anterior.slug}`)
    notFound()
  }

  const t = textos(pais)
  const v = productoEnPais(p, pais)
  const disponibles = paisesDisponibles(p)
  const datos = await obtenerPais(pais)
  const wa = linkWhatsApp(datos, `Hola, quiero cotizar el producto ${p.modelo} (${v.nombre}).`)
  const categoriaPrincipal = v.categorias[0]

  // Productos de la misma categoría disponibles en este país; si son pocos, se completan con otros de la misma marca.
  const delPais = await productosDePais(pais)
  const idsCategorias = v.categorias.map((c) => c.id)
  const marcaId = typeof p.marca === 'object' ? p.marca?.id : p.marca
  const deCategoria = delPais.filter((o) => o.id !== p.id && o.categorias?.some((c) => idsCategorias.includes(typeof c === 'object' ? c.id : c)))
  const deMarca = delPais.filter((o) => o.id !== p.id && !deCategoria.includes(o) && (typeof o.marca === 'object' ? o.marca?.id : o.marca) === marcaId)
  const similares = [...deCategoria, ...deMarca].slice(0, 12)
  const videos = videosDeCategorias(v.categorias.map((c) => c.slug)).slice(0, 3)

  const cotizar = wa ? (
    <Boton asChild variante="whatsapp" tamano="lg" className="w-full sm:w-auto">
      <a href={wa} target="_blank" rel="noopener">
        <Icono nombre="whatsapp" tamano={20} /> {t.pediCotizacion}
      </a>
    </Boton>
  ) : datos?.email ? (
    <Boton asChild tamano="lg" className="w-full sm:w-auto">
      <a href={`mailto:${datos.email}?subject=${encodeURIComponent(`Cotización ${p.modelo}`)}`}>
        <Icono nombre="email" tamano={20} /> {t.pediCotizacion}
      </a>
    </Boton>
  ) : null

  return (
    <>
      <div className="relative isolate overflow-x-clip">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] fondo-grilla opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-24 left-1/4 -z-10 size-[480px] rounded-full bg-marca-400/15 blur-[120px]"
        />
        <div>
          <nav
            aria-label="Ruta"
            className="contenedor flex flex-wrap items-center gap-1.5 pt-6 pb-2 text-sm text-zinc-500"
          >
            <Link href={`/${pais}`} className="hover:text-marca-600">
              Inicio
            </Link>
            <Icono nombre="derecha" tamano={14} className="text-zinc-300" />
            <Link href={`/${pais}/productos`} className="hover:text-marca-600">
              Productos
            </Link>
            {categoriaPrincipal && (
              <>
                <Icono nombre="derecha" tamano={14} className="text-zinc-300" />
                <Link
                  href={`/${pais}/productos/${categoriaPrincipal.slug}`}
                  className="capitalize hover:text-marca-600"
                >
                  {categoriaPrincipal.nombre.toLowerCase()}
                </Link>
              </>
            )}
            <Icono nombre="derecha" tamano={14} className="text-zinc-300" />
            <span className="max-w-[16rem] truncate text-grafito">{v.nombre}</span>
          </nav>
        </div>

        {!v.disponible && (
          <div className="contenedor pt-6">
            <div
              className="flex gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-amber-900"
              role="status"
              data-anima-icono
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Icono nombre="aviso" tamano={22} alAparecer />
              </span>
              <div>
                <p className="font-semibold">
                  Este producto no se comercializa en {PAISES[pais].nombre}.
                </p>
                {disponibles.length > 0 && (
                  <p className="mt-1 text-sm">
                    Está disponible en{' '}
                    {disponibles.map((c, i) => (
                      <span key={c}>
                        {i > 0 && (i === disponibles.length - 1 ? ' y ' : ', ')}
                        <Link
                          href={`/${c}/producto/${p.slug}`}
                          className="font-medium underline underline-offset-2 hover:text-amber-700"
                        >
                          {PAISES[c].bandera} {PAISES[c].nombre}
                        </Link>
                      </span>
                    ))}
                    .
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <article className="contenedor grid gap-10 py-8 sm:py-12 lg:grid-cols-2 lg:gap-16">
          <div className={v.disponible ? 'min-w-0' : 'min-w-0 opacity-80 grayscale-[30%]'}>
            <div className="lg:sticky lg:top-28">
              <Galeria imagenes={v.imagenes} nombre={v.nombre} />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-2">
              {v.marca && <Insignia>{v.marca.nombre}</Insignia>}
              {categoriaPrincipal && (
                <Insignia variante="neutra" className="capitalize">
                  {categoriaPrincipal.nombre.toLowerCase()}
                </Insignia>
              )}
              {p.nuevo && (
                <Insignia variante="nuevo">
                  <Icono nombre="nuevo" tamano={12} /> Nuevo
                </Insignia>
              )}
            </div>
            <h1 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]">
              {v.nombre}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
              Modelo <CopiarModelo modelo={p.modelo} />
              <span className="ml-auto">
                <Compartir titulo={`${v.nombre} (${p.modelo})`} />
              </span>
            </div>
            {v.especificaciones.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {v.especificaciones.slice(0, 4).map((s, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-zinc-200/80 bg-white/80 p-3.5 backdrop-blur transition hover:border-marca-200 hover:shadow-tarjeta"
                  >
                    <dt className="truncate text-[11px] font-medium tracking-wide text-zinc-400 uppercase">
                      {s.nombre}
                    </dt>
                    <dd className="mt-1 line-clamp-2 text-sm font-semibold text-grafito">
                      {s.valor}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {p.descripcion && (
              <div className="mt-6 space-y-3 text-[17px] leading-relaxed text-zinc-600">
                {p.descripcion.split(/\n{2,}/).map((par, i) => (
                  <p key={i}>{par}</p>
                ))}
              </div>
            )}

            {v.disponible && (
              <div id="cta-producto" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {cotizar}
                {v.datasheetUrl && (
                  <Boton asChild variante="borde" tamano="lg" className="w-full sm:w-auto">
                    <a href={v.datasheetUrl} target="_blank" rel="noopener">
                      <Icono nombre="descarga" tamano={20} /> Descargar datasheet
                    </a>
                  </Boton>
                )}
              </div>
            )}

            <ul className="mt-8 grid grid-cols-3 gap-2 rounded-3xl border border-zinc-200/80 bg-zinc-50/60 p-2">
              {GARANTIAS.map((g) => (
                <li
                  key={g.texto}
                  className="flex flex-col items-center gap-2 rounded-2xl px-2 py-3 text-center text-xs font-medium text-zinc-600"
                  data-anima-icono
                >
                  <Icono nombre={g.icono} tamano={22} className="text-marca-500" alAparecer />
                  {g.texto}
                </li>
              ))}
            </ul>

            <Pestanas
              defaultValue={v.especificaciones.length ? 'specs' : 'paises'}
              className="mt-10"
            >
              <ListaPestanas aria-label="Información del producto">
                {v.especificaciones.length > 0 && <Pestana value="specs">Especificaciones</Pestana>}
                <Pestana value="paises">Disponibilidad</Pestana>
                {v.datasheetUrl && <Pestana value="docs">Documentación</Pestana>}
              </ListaPestanas>
              {v.especificaciones.length > 0 && (
                <ContenidoPestana value="specs">
                  <dl className="divide-y divide-zinc-100 overflow-hidden rounded-3xl border border-zinc-200/80">
                    {v.especificaciones.map((s, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-5 py-3.5 text-sm odd:bg-zinc-50/70"
                      >
                        <dt className="font-medium text-zinc-500">{s.nombre}</dt>
                        <dd className="text-grafito">{s.valor}</dd>
                      </div>
                    ))}
                  </dl>
                </ContenidoPestana>
              )}
              <ContenidoPestana value="paises">
                <ul className="grid gap-2 sm:grid-cols-3">
                  {CODIGOS_PAIS.map((c) => {
                    const si = !!p.paises?.[c]?.disponible
                    return (
                      <li key={c}>
                        <Link
                          href={`/${c}/producto/${p.slug}`}
                          className={`flex items-center gap-3 rounded-2xl border p-4 transition ${si ? 'border-emerald-200 bg-emerald-50/60 hover:border-emerald-300' : 'border-zinc-200 bg-zinc-50 text-zinc-500'} ${c === pais ? 'ring-2 ring-marca-500/30' : ''}`}
                        >
                          <span className="text-2xl leading-none">{PAISES[c].bandera}</span>
                          <span className="flex-1">
                            <span className="block text-sm font-medium text-grafito">
                              {PAISES[c].nombre}
                            </span>
                            <span className={`text-xs ${si ? 'text-emerald-700' : ''}`}>
                              {si ? 'Disponible' : 'No disponible'}
                            </span>
                          </span>
                          <Icono
                            nombre={si ? 'listo' : 'no'}
                            tamano={18}
                            className={si ? 'text-emerald-600' : 'text-zinc-400'}
                          />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </ContenidoPestana>
              {v.datasheetUrl && (
                <ContenidoPestana value="docs">
                  <a
                    href={v.datasheetUrl}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center gap-4 rounded-3xl border border-zinc-200/80 p-5 transition hover:border-marca-300 hover:bg-marca-50/50"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-marca-50 text-marca-600 group-hover:bg-white">
                      <Icono nombre="documento" tamano={24} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">Datasheet {p.modelo}</span>
                      <span className="text-sm text-zinc-500">Ficha técnica en PDF</span>
                    </span>
                    <Icono nombre="descarga" tamano={20} className="text-marca-500" />
                  </a>
                </ContenidoPestana>
              )}
            </Pestanas>
          </div>
        </article>

        {videos.length > 0 && (
          <section className="contenedor border-t border-zinc-100 py-16 sm:py-24">
            <TituloSeccion
              etiqueta="Capacitación"
              icono="capacitacion"
              titulo={pais === 'ar' ? 'Aprendé a instalarlo' : 'Aprende a instalarlo'}
              resaltar={['instalarlo']}
              className="mb-10"
            />
            <GrillaVideos videos={videos} filtros={false} />
          </section>
        )}

        {similares.length > 0 && (
          <section className="overflow-hidden bg-zinc-50 py-16 sm:py-20">
            <div className="contenedor">
              <Aparecer>
                <Carrusel
                  titulo={
                    <h2 className="text-2xl font-semibold sm:text-4xl">
                      {v.disponible
                        ? 'Productos relacionados'
                        : `Productos similares en ${PAISES[pais].nombre}`}
                    </h2>
                  }
                >
                  {similares.map((o) => (
                    <TarjetaProducto key={o.id} p={resumir(o, pais)} pais={pais} />
                  ))}
                </Carrusel>
              </Aparecer>
            </div>
          </section>
        )}

        <BandaAyuda pais={pais} whatsapp={wa} email={datos?.email} />
      </div>
      {v.disponible && cotizar && (
        <BarraCotizar
          objetivo="cta-producto"
          nombre={v.nombre}
          modelo={p.modelo}
          imagen={v.imagenes[0]?.miniatura}
        >
          {cotizar}
        </BarraCotizar>
      )}
    </>
  )
}
