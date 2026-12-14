import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { BandaAyuda } from '@/components/BandaAyuda'
import { Bandera } from '@/components/Bandera'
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
import {
  obtenerPais,
  productoPorSlug,
  productoPorSlugAnterior,
  productosDePais,
  todosLosSlugs,
} from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { descripcionLimpia, paisesDisponibles, productoEnPais } from '@/lib/producto'
import { cn } from '@/lib/utils'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { BarraCotizar } from './BarraCotizar'
import { Compartir } from './Compartir'
import { Descripcion } from './Descripcion'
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
    description: descripcionLimpia(p.descripcion).slice(0, 160) || undefined,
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
  const descripcion = descripcionLimpia(p.descripcion)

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
      <div className="relative isolate -mt-[68px] overflow-x-clip pt-[68px]">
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
                  className="hover:text-marca-600"
                >
                  {categoriaPrincipal.nombre}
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
                          <Bandera pais={c} className="mr-1 align-[-0.05em]" />{PAISES[c].nombre}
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

        <article className="contenedor grid gap-10 pt-6 pb-14 sm:pt-8 sm:pb-20 lg:grid-cols-2 lg:gap-16">
          <div className={v.disponible ? 'min-w-0' : 'min-w-0 opacity-80 grayscale-[30%]'}>
            <div className="lg:sticky lg:top-24">
              <Galeria imagenes={v.imagenes} nombre={v.nombre} />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-2">
              {v.marca && <Insignia>{v.marca.nombre}</Insignia>}
              {categoriaPrincipal && (
                <Link href={`/${pais}/productos/${categoriaPrincipal.slug}`}>
                  <Insignia variante="neutra" className="transition hover:bg-zinc-200">
                    {categoriaPrincipal.nombre}
                  </Insignia>
                </Link>
              )}
              {p.nuevo && (
                <Insignia variante="nuevo">
                  <Icono nombre="nuevo" tamano={12} /> Nuevo
                </Insignia>
              )}
            </div>
            <h1 className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">{v.nombre}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
              Modelo <CopiarModelo modelo={p.modelo} />
              <span className="ml-auto">
                <Compartir titulo={`${v.nombre} (${p.modelo})`} />
              </span>
            </div>

            {/* Dónde se vende: el país actual resaltado y un toque lleva a la ficha de otro país. */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-zinc-500">Disponible en</span>
              {CODIGOS_PAIS.map((c) => {
                const si = !!p.paises?.[c]?.disponible
                return (
                  <Link
                    key={c}
                    href={`/${c}/producto/${p.slug}`}
                    aria-current={c === pais ? 'page' : undefined}
                    title={si ? `Disponible en ${PAISES[c].nombre}` : `No disponible en ${PAISES[c].nombre}`}
                    className={cn(
                      'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 transition',
                      si ? 'text-grafito hover:border-marca-300' : 'text-zinc-400 line-through decoration-zinc-300',
                      c === pais ? 'border-marca-300 bg-marca-50' : 'border-zinc-200',
                    )}
                  >
                    <Bandera pais={c} className={si ? undefined : 'opacity-40'} /> {PAISES[c].nombre}
                  </Link>
                )
              })}
            </div>

            {descripcion && (
              <div className="mt-6">
                <Descripcion texto={descripcion} voseo={pais === 'ar'} />
              </div>
            )}

            {v.disponible && (
              <div id="cta-producto" className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
            {v.disponible && (
              <Link
                href={`/${pais}/distribuidores`}
                className="group mt-4 inline-flex items-center gap-2 self-start text-sm text-zinc-500 transition hover:text-marca-600"
              >
                <Icono nombre="ubicacion" tamano={16} className="text-marca-500" />
                {pais === 'ar' ? '¿Preferís comprarlo cerca? Buscá un distribuidor' : '¿Prefieres comprarlo cerca? Busca un distribuidor'}
                <Icono nombre="flecha" tamano={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}

            {v.especificaciones.length > 0 && (
              <div className="mt-8">
                <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {v.especificaciones.slice(0, 4).map((s, i) => (
                    <div key={i} className="rounded-2xl border border-zinc-200/80 bg-white p-3.5">
                      <dt className="truncate text-[11px] font-medium tracking-wide text-zinc-400 uppercase">{s.nombre}</dt>
                      <dd className="mt-1 line-clamp-2 text-sm font-semibold text-grafito">{s.valor}</dd>
                    </div>
                  ))}
                </dl>
                {v.especificaciones.length > 4 && (
                  <a
                    href="#especificaciones"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-marca-600 hover:text-marca-700"
                  >
                    Ver las {v.especificaciones.length} especificaciones <Icono nombre="desplegar" tamano={15} />
                  </a>
                )}
              </div>
            )}

            <ul className="mt-8 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-6">
              {GARANTIAS.map((g) => (
                <li key={g.texto} className="flex items-center gap-2.5 text-xs font-medium text-zinc-600 sm:text-sm" data-anima-icono>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-marca-50 text-marca-600">
                    <Icono nombre={g.icono} tamano={18} alAparecer />
                  </span>
                  {g.texto}
                </li>
              ))}
            </ul>
          </div>
        </article>

        {v.especificaciones.length > 0 && (
          <section id="especificaciones" className="scroll-mt-24 border-t border-zinc-100 bg-zinc-50/60 py-14 sm:py-20">
            <div className="contenedor grid gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">Especificaciones técnicas</h2>
                <dl className="mt-6 grid overflow-hidden rounded-3xl border border-zinc-200/80 bg-white sm:grid-cols-2">
                  {v.especificaciones.map((s, i) => (
                    <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm sm:odd:border-r">
                      <dt className="text-zinc-500">{s.nombre}</dt>
                      <dd className="font-medium text-grafito">{s.valor}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <aside className="space-y-3 lg:pt-14">
                {v.datasheetUrl && (
                  <a
                    href={v.datasheetUrl}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-5 transition hover:border-marca-300"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-marca-50 text-marca-600">
                      <Icono nombre="documento" tamano={24} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">Datasheet {p.modelo}</span>
                      <span className="text-sm text-zinc-500">Ficha técnica en PDF</span>
                    </span>
                    <Icono nombre="descarga" tamano={20} className="text-marca-500" />
                  </a>
                )}
                {wa && (
                  <a
                    href={linkWhatsApp(datos, `Hola, tengo una consulta técnica sobre ${p.modelo} (${v.nombre}).`)}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-5 transition hover:border-marca-300"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-whatsapp/10 text-whatsapp">
                      <Icono nombre="soporte" tamano={24} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{pais === 'ar' ? '¿Tenés una duda técnica?' : '¿Tienes una duda técnica?'}</span>
                      <span className="text-sm text-zinc-500">{pais === 'ar' ? 'Consultale a nuestro equipo' : 'Consulta a nuestro equipo'}</span>
                    </span>
                    <Icono nombre="flecha" tamano={18} className="text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-marca-500" />
                  </a>
                )}
              </aside>
            </div>
          </section>
        )}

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
