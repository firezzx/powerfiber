import type { Metadata } from 'next'
import Link from 'next/link'
import { linkWhatsApp } from '@/components/Contacto'
import { Aparecer } from '@/components/efectos/Aparecer'
import { Contador } from '@/components/efectos/Contador'
import { TarjetaFoco } from '@/components/efectos/Foco'
import { HazDeBorde } from '@/components/efectos/HazDeBorde'
import { LucesFibra } from '@/components/efectos/LucesFibra'
import { Marquesina } from '@/components/efectos/Marquesina'
import { Icono, type NombreIcono } from '@/components/Icono'
import { ICONO_MARCA } from '@/lib/marcas'
import { TarjetaProducto } from '@/components/TarjetaProducto'
import { Boton } from '@/components/ui/boton'
import { Carrusel } from '@/components/ui/carrusel'
import { Insignia } from '@/components/ui/insignia'
import { menuCatalogo } from '@/lib/catalogo'
import { obtenerPais, productosDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { cn } from '@/lib/utils'
import { resumir } from '../resumen'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { alternates: alternativas(pais, '') }
}

const LOGO_MARCA: Record<string, string> = {
  POWERFIBER: '/marcas/powerfiber.webp',
  POWERLAN: '/marcas/powerlan.webp',
  POWERCAM: '/marcas/powercam.webp',
}

const SERVICIOS: { icono: NombreIcono; titulo: string; texto: string }[] = [
  { icono: 'capacitacion', titulo: 'Capacitaciones', texto: 'Cursos y webinars para que tu equipo instale y mantenga redes de fibra con confianza.' },
  { icono: 'soporte', titulo: 'Soporte y call center', texto: 'Asesoramiento técnico antes y después de la compra, con gente que conoce el producto.' },
  { icono: 'logistica', titulo: 'Logística y despacho', texto: 'Stock disponible y envíos a todo el país, para que la obra no se frene.' },
  { icono: 'garantia', titulo: 'Garantía y servicio técnico', texto: 'Respaldo directo de fábrica en todos nuestros productos.' },
]

/** Resalta con el degradé de la marca la última palabra del título. */
function TituloResaltado({ texto }: { texto: string }) {
  const palabras = texto.trim().split(/\s+/)
  const ultima = palabras.pop()
  return (
    <>
      {palabras.join(' ')} <span className="texto-degrade">{ultima}</span>
    </>
  )
}

export default async function Portada({ params }: Props) {
  const { pais } = await params
  const t = textos(pais)
  const [datos, productos, marcas] = await Promise.all([obtenerPais(pais), productosDePais(pais), menuCatalogo(pais)])

  const idsDestacados = (datos?.destacados ?? []).map((d) => (typeof d === 'object' ? d.id : d))
  const destacados = (idsDestacados.length
    ? productos.filter((p) => idsDestacados.includes(p.id))
    : productos.filter((p) => p.nuevo || p.destacado)
  )
    .slice(0, 10)
    .map((p) => resumir(p, pais))
  const conImagen = (destacados.length >= 3 ? destacados : productos.map((p) => resumir(p, pais))).filter((p) => p.imagen)
  const vitrina = conImagen.slice(0, 3)
  const categorias = marcas.flatMap((m) => m.categorias)
  const wa = linkWhatsApp(datos, 'Hola, necesito asesoramiento técnico.')

  return (
    <>
      {/* Portada */}
      <section className="relative isolate overflow-hidden bg-grafito-950 text-white">
        <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [--color-grilla:rgb(255_255_255/5%)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-32 -left-32 -z-10 size-[36rem] animate-brillo rounded-full bg-marca-500/30 blur-[120px]" />
        <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[30rem] animate-brillo rounded-full bg-celeste/20 blur-[120px] [animation-delay:-3s]" />
        <LucesFibra className="absolute inset-0 -z-10 size-full" />

        <div className="contenedor grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div>
            <Aparecer>
              <Insignia variante="vidrio" className="px-3 py-1 text-[13px] font-medium">
                <span className="relative mr-1 flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-celeste opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-celeste" />
                </span>
                {PAISES[pais].bandera} POWERFIBER {PAISES[pais].nombre}
              </Insignia>
            </Aparecer>
            <Aparecer retraso={0.08}>
              <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
                <TituloResaltado texto={datos?.heroTitulo || t.unite} />
              </h1>
            </Aparecer>
            <Aparecer retraso={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                {datos?.heroTexto || 'Fibra óptica, cableado estructurado y cámaras HD para ISPs e instaladores. Calidad de fábrica, stock y soporte técnico real.'}
              </p>
            </Aparecer>
            <Aparecer retraso={0.24} className="mt-9 flex flex-wrap gap-3">
              <Boton asChild tamano="lg">
                <Link href={`/${pais}/productos`}>
                  {t.verCatalogo} <Icono nombre="flecha" tamano={18} />
                </Link>
              </Boton>
              <Boton asChild variante="vidrio" tamano="lg">
                <Link href={`/${pais}/distribuidores`}>
                  <Icono nombre="ubicacion" tamano={18} /> {t.encontraDistribuidor}
                </Link>
              </Boton>
            </Aparecer>
            <Aparecer retraso={0.32}>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { valor: productos.length, texto: 'productos', sufijo: '' },
                  { valor: categorias.length, texto: 'categorías', sufijo: '' },
                  { valor: 3, texto: 'países', sufijo: '' },
                ].map((c) => (
                  <div key={c.texto}>
                    <dd className="font-display text-3xl font-semibold sm:text-4xl">
                      <Contador valor={c.valor} sufijo={c.sufijo} />
                    </dd>
                    <dt className="mt-1 text-sm text-white/50">{c.texto}</dt>
                  </div>
                ))}
              </dl>
            </Aparecer>
          </div>

          {vitrina.length === 3 && (
            <div className="relative hidden h-[520px] lg:block" aria-hidden>
              {vitrina.map((p, i) => (
                <Aparecer
                  key={p.slug}
                  retraso={0.2 + i * 0.12}
                  className={cn(
                    'absolute',
                    i === 0 && 'top-6 left-4 z-20 w-64',
                    i === 1 && 'top-28 right-0 z-10 w-72',
                    i === 2 && 'bottom-0 left-28 z-30 w-60',
                  )}
                >
                  <div
                    className="relative animate-flotar rounded-3xl border border-white/10 bg-white p-5 shadow-[0_40px_80px_-20px_rgb(0_0_0/60%)]"
                    style={{ animationDelay: `${-i * 2.2}s` }}
                  >
                    {i === 1 && <HazDeBorde duracion={7} tamano={140} />}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.imagen} alt="" width={600} height={600} className="aspect-square w-full object-contain mix-blend-multiply" />
                    <p className="mt-3 truncate text-sm font-medium text-grafito">{p.nombre}</p>
                    <p className="font-mono text-xs text-zinc-500">{p.modelo}</p>
                  </div>
                </Aparecer>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cinta de marcas y categorías */}
      <section aria-label="Marcas y categorías" className="border-b border-zinc-100 bg-white py-7">
        <Marquesina duracion={45}>
          {marcas.map((m) => (
            <div key={m.id} className="flex items-center gap-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_MARCA[m.nombre]} alt={m.nombre} width={160} height={40} className="h-8 w-auto opacity-80" />
              {m.categorias.slice(0, 4).map((c) => (
                <span key={c.slug} className="flex items-center gap-10 text-sm font-medium tracking-wide whitespace-nowrap text-zinc-400 uppercase">
                  {c.nombre}
                  <span className="size-1.5 rounded-full bg-marca-300" />
                </span>
              ))}
            </div>
          ))}
        </Marquesina>
      </section>

      {/* Marcas y categorías en grilla */}
      <section className="contenedor py-20 sm:py-28">
        <Aparecer className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wider text-marca-600 uppercase">Catálogo</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Todo para tu red, en un solo lugar</h2>
          <p className="mt-4 text-lg text-zinc-500">Elegí una marca o una categoría y encontrá el producto que necesitás.</p>
        </Aparecer>
        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {marcas.map((m, i) => (
            <Aparecer key={m.id} retraso={i * 0.08} className={cn(i === 0 && 'lg:col-span-2 lg:row-span-2')}>
              <TarjetaFoco
                className={cn(
                  'flex h-full flex-col rounded-4xl border border-zinc-200/80 p-6 sm:p-8',
                  i === 0 ? 'bg-gradient-to-br from-marca-50 via-white to-white' : 'bg-zinc-50/60',
                )}
              >
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOGO_MARCA[m.nombre]} alt={m.nombre} width={200} height={50} className={cn('w-auto', i === 0 ? 'h-10' : 'h-8')} />
                    {m.bajada && <p className="mt-3 text-zinc-500">{m.bajada}</p>}
                  </div>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-marca-500 shadow-tarjeta" data-anima-icono>
                    <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={24} alAparecer />
                  </span>
                </div>
                {i === 0 && (
                  <div className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {m.categorias.filter((c) => c.imagen).slice(0, 4).map((c) => (
                      <Link
                        key={c.slug}
                        href={`/${pais}/productos/${c.slug}`}
                        className="group/img overflow-hidden rounded-2xl border border-zinc-200/70 bg-white transition hover:border-marca-300 hover:shadow-tarjeta-hover"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.imagen} alt="" width={300} height={300} loading="lazy" className="aspect-square w-full object-contain p-3 mix-blend-multiply transition duration-500 group-hover/img:scale-105" />
                        <p className="truncate border-t border-zinc-100 px-3 py-2 text-xs font-medium capitalize">{c.nombre.toLowerCase()}</p>
                      </Link>
                    ))}
                  </div>
                )}
                <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
                  {m.categorias.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/${pais}/productos/${c.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm capitalize transition hover:border-marca-300 hover:bg-marca-50 hover:text-marca-700"
                    >
                      {c.nombre.toLowerCase()} <span className="text-xs text-zinc-400">{c.cantidad}</span>
                    </Link>
                  ))}
                </div>
              </TarjetaFoco>
            </Aparecer>
          ))}
        </div>
      </section>

      {/* Destacados */}
      {destacados.length > 0 && (
        <section className="overflow-hidden bg-zinc-50 py-20 sm:py-28">
          <div className="contenedor">
            <Carrusel
              titulo={
                <div data-anima-icono>
                  <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-marca-600 uppercase">
                    <Icono nombre="nuevo" tamano={18} alAparecer /> Novedades
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">{t.descubri}</h2>
                </div>
              }
              acciones={
                <Link href={`/${pais}/productos`} className="mr-2 hidden items-center gap-1 text-sm font-medium text-marca-600 hover:text-marca-700 sm:inline-flex">
                  Ver todos <Icono nombre="flecha" tamano={16} />
                </Link>
              }
            >
              {destacados.map((p) => (
                <TarjetaProducto key={p.slug} p={p} pais={pais} />
              ))}
            </Carrusel>
          </div>
        </section>
      )}

      {/* Servicios */}
      <section className="contenedor py-20 sm:py-28">
        <Aparecer className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-marca-600 uppercase">Servicio</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">El servicio, nuestra pasión</h2>
          <p className="mt-4 text-lg text-zinc-500">Más que productos: te acompañamos en cada etapa de tu red.</p>
        </Aparecer>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICIOS.map(({ icono, titulo, texto }, i) => (
            <Aparecer key={titulo} retraso={i * 0.08}>
              <TarjetaFoco className="h-full rounded-3xl border border-zinc-200/80 bg-white p-7 transition hover:border-marca-200" data-anima-icono>
                <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-marca-500 to-celeste text-white shadow-brillo">
                  <Icono nombre={icono} tamano={26} alAparecer />
                </span>
                <h3 className="relative mt-6 font-sans text-lg font-semibold">{titulo}</h3>
                <p className="relative mt-2 leading-relaxed text-zinc-500">{texto}</p>
              </TarjetaFoco>
            </Aparecer>
          ))}
        </div>
      </section>

      {/* Llamado a la acción */}
      <section className="contenedor pb-20 sm:pb-28">
        <Aparecer>
          <div className="relative isolate overflow-hidden rounded-4xl bg-gradient-to-br from-marca-500 via-marca-600 to-marca-800 px-6 py-14 text-white sm:px-14 sm:py-20">
            <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [--color-grilla:rgb(255_255_255/10%)] [mask-image:linear-gradient(to_left,black,transparent)]" />
            <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-celeste/40 blur-3xl" />
            <HazDeBorde duracion={10} tamano={260} />
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl font-semibold sm:text-5xl">¿Necesitás asesoramiento técnico?</h2>
                <p className="mt-4 max-w-xl text-lg text-white/80">
                  {t.escribinos} y te ayudamos a elegir los productos para tu proyecto, o encontrá el distribuidor más cercano.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                {wa && (
                  <Boton asChild variante="oscuro" tamano="lg">
                    <a href={wa} target="_blank" rel="noopener">
                      <Icono nombre="whatsapp" tamano={18} /> {t.escribinos} por WhatsApp
                    </a>
                  </Boton>
                )}
                <Boton asChild variante="vidrio" tamano="lg">
                  <Link href={`/${pais}/distribuidores`}>
                    <Icono nombre="ubicacion" tamano={18} /> Distribuidores
                  </Link>
                </Boton>
              </div>
            </div>
          </div>
        </Aparecer>
      </section>
    </>
  )
}
