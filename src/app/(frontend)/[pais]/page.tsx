import type { Metadata } from 'next'
import Link from 'next/link'
import { linkWhatsApp } from '@/components/Contacto'
import { Aparecer } from '@/components/efectos/Aparecer'
import { Contador } from '@/components/efectos/Contador'
import { Marquesina } from '@/components/efectos/Marquesina'
import { TextoRevelado } from '@/components/efectos/TextoRevelado'
import { VideoFondo } from '@/components/efectos/VideoFondo'
import { Icono } from '@/components/Icono'
import { VideosDestacados } from '@/components/capacitacion/Videos'
import { CarruselBanners, type Banner } from '@/components/portada/CarruselBanners'
import { GrillaCategorias } from '@/components/portada/GrillaCategorias'
import { LogosDistribuidores } from '@/components/portada/LogosDistribuidores'
import { Preguntas, type Pregunta } from '@/components/portada/Preguntas'
import { TituloSeccion } from '@/components/portada/TituloSeccion'
import { MarcoScroll } from '@/components/portada/MarcoScroll'
import { PasosScroll, type Paso } from '@/components/portada/PasosScroll'
import { TarjetaMarca } from '@/components/portada/TarjetaMarca'
import { TarjetaProducto } from '@/components/TarjetaProducto'
import { Boton } from '@/components/ui/boton'
import { Carrusel } from '@/components/ui/carrusel'
import { menuCatalogo } from '@/lib/catalogo'
import { CANAL_YOUTUBE, VIDEOS } from '@/lib/capacitacion'
import { distribuidoresDePais, obtenerPais, productosDePais } from '@/lib/datos'
import { logosDe } from '@/lib/imagenes'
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

const PASOS: Paso[] = [
  {
    icono: 'capacitacion',
    titulo: 'Capacitación',
    texto: 'Cursos y webinars para que tu equipo instale y mantenga redes de fibra con confianza.',
    detalle: 'Presenciales y en línea',
  },
  {
    icono: 'soporte',
    titulo: 'Soporte técnico real',
    texto: 'Asesoramiento antes y después de la compra, con gente que conoce cada producto.',
    detalle: 'Atención directa de fábrica',
  },
  {
    icono: 'logistica',
    titulo: 'Stock y logística',
    texto: 'Stock disponible y despachos a todo el país, para que la obra no se frene.',
    detalle: 'Envíos a todo el país',
  },
  {
    icono: 'garantia',
    titulo: 'Garantía y servicio técnico',
    texto: 'Respaldo directo de fábrica en todos nuestros productos.',
    detalle: 'Garantía oficial',
  },
]

export default async function Portada({ params }: Props) {
  const { pais } = await params
  const t = textos(pais)
  const [datos, productos, marcas, distribuidores] = await Promise.all([
    obtenerPais(pais),
    productosDePais(pais),
    menuCatalogo(pais),
    distribuidoresDePais(pais),
  ])

  const resumenes = productos.map((p) => resumir(p, pais))
  const idsDestacados = (datos?.destacados ?? []).map((d) => (typeof d === 'object' ? d.id : d))
  const destacados = (
    idsDestacados.length
      ? productos.filter((p) => idsDestacados.includes(p.id))
      : productos.filter((p) => p.nuevo || p.destacado)
  )
    .slice(0, 12)
    .map((p) => resumir(p, pais))
  const conImagen = resumenes.filter((p) => p.imagen)
  // Una muestra variada para la cinta: un producto de cada categoría, alternando.
  const vistos = new Set<string>()
  const muestra = conImagen.filter((p) => {
    const c = p.categorias[0]
    if (!c || vistos.has(c)) return false
    vistos.add(c)
    return true
  })
  const cinta = [...muestra, ...conImagen.filter((p) => !muestra.includes(p))].slice(0, 28)
  const categorias = marcas.flatMap((m) => m.categorias)
  const wa = linkWhatsApp(datos, 'Hola, necesito asesoramiento técnico.')
  const titulo = datos?.heroTitulo || t.unite
  const voseo = pais === 'ar'
  const logos = logosDe(distribuidores)
  const localidades = new Set(
    distribuidores.map((d) => d.localidad?.split(',').pop()?.trim()).filter(Boolean),
  ).size

  const preguntas: Pregunta[] = [
    {
      pregunta: '¿Dónde puedo comprar productos POWER?',
      respuesta: (
        <>
          A través de nuestra red de distribuidores oficiales en {PAISES[pais].nombre}.{' '}
          <Link
            href={`/${pais}/distribuidores`}
            className="font-medium text-marca-600 underline-offset-4 hover:underline"
          >
            {voseo ? 'Mirá la lista completa' : 'Mira la lista completa'}
          </Link>{' '}
          con dirección, teléfono y web de cada uno.
        </>
      ),
    },
    {
      pregunta: '¿Cómo pido una cotización?',
      respuesta: voseo
        ? 'Escribinos por WhatsApp o email con los modelos y las cantidades que necesitás. También podés pedirla desde la ficha de cada producto, con el botón “Pedí tu cotización”.'
        : 'Escríbenos por WhatsApp o email con los modelos y las cantidades que necesitas. También puedes pedirla desde la ficha de cada producto, con el botón “Pide tu cotización”.',
    },
    {
      pregunta: '¿Dónde encuentro las fichas técnicas?',
      respuesta: (
        <>
          Cada producto tiene su datasheet en PDF para descargar desde la ficha. Además, el{' '}
          <a
            href="/catalogo-powerfiber.pdf"
            target="_blank"
            rel="noopener"
            className="font-medium text-marca-600 underline-offset-4 hover:underline"
          >
            catálogo completo
          </a>{' '}
          reúne toda la línea en un solo archivo.
        </>
      ),
    },
    {
      pregunta: '¿Tienen capacitación para instaladores?',
      respuesta: (
        <>
          Sí. Tenemos {VIDEOS.length} videos tutoriales y webinars sobre cajas NAP, racks,
          conectores y herramientas.{' '}
          <Link
            href={`/${pais}/capacitacion`}
            className="font-medium text-marca-600 underline-offset-4 hover:underline"
          >
            {voseo ? 'Miralos acá' : 'Míralos aquí'}
          </Link>
          .
        </>
      ),
    },
    {
      pregunta: '¿Los productos tienen garantía?',
      respuesta: voseo
        ? 'Sí, todos nuestros productos tienen garantía de fábrica y soporte técnico directo, antes y después de la compra.'
        : 'Sí, todos nuestros productos tienen garantía de fábrica y soporte técnico directo, antes y después de la compra.',
    },
  ]

  const banners: Banner[] = [
    {
      escritorio: '/banners/catalogo.webp',
      movil: '/banners/catalogo-movil.webp',
      alt: 'Nuevo catálogo POWERFIBER',
      href: '/catalogo-powerfiber.pdf',
      externo: true,
    },
    {
      escritorio: '/banners/rack-mural.webp',
      movil: '/banners/rack-mural-movil.webp',
      alt: 'Rack mural de 4, 6, 9, 12 y 15 unidades',
      href: `/${pais}/productos/racks`,
    },
    {
      escritorio: '/banners/distribuidores.webp',
      movil: '/banners/distribuidores-movil.webp',
      alt: 'Distribuidores oficiales',
      href: `/${pais}/distribuidores`,
    },
    {
      escritorio: '/banners/app.webp',
      movil: '/banners/app-movil.webp',
      alt: 'App de POWERFIBER',
      href: 'https://app.power-fiber.net/',
      externo: true,
    },
    {
      escritorio: '/banners/instagram.webp',
      movil: '/banners/instagram-movil.webp',
      alt: pais === 'ar' ? 'Seguinos en Instagram' : 'Síguenos en Instagram',
      href: 'https://www.instagram.com/powerfiber_/',
      externo: true,
    },
  ]

  return (
    <>
      {/* ───────── Portada ───────── */}
      <section className="grano relative isolate -mt-[76px] overflow-hidden bg-grafito-950 pt-[76px] text-white">
        <VideoFondo
          src="/videos/lineas.mp4"
          poster="/videos/lineas.webp"
          className="absolute inset-0 -z-30 size-full opacity-70"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,transparent_0%,rgb(17_17_19/55%)_60%,rgb(17_17_19)_100%)]"
        />
        <div
          aria-hidden
          className="fondo-grilla absolute inset-0 -z-20 [--color-grilla:rgb(255_255_255/5%)] [--tam-grilla:64px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_30%,black,transparent)]"
        />
        <div
          aria-hidden
          className="absolute top-[30%] left-1/2 -z-20 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-marca-500/25 blur-[140px]"
        />

        <div className="contenedor flex flex-col items-center pt-16 pb-14 text-center sm:pt-24 lg:pt-28">
          <Aparecer>
            <Link
              href="#novedades"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pr-3 pl-1 text-sm text-white/80 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
            >
              <span className="rounded-full bg-marca-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                {PAISES[pais].bandera} {PAISES[pais].nombre}
              </span>
              {productos.length} productos disponibles
              <Icono
                nombre="flecha"
                tamano={14}
                className="text-white/50 transition group-hover:translate-x-0.5 group-hover:text-white"
              />
            </Link>
          </Aparecer>
          <h1 className="mt-8 max-w-5xl text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.035em] sm:text-7xl lg:text-[6.5rem]">
            <TextoRevelado texto={titulo} resaltar={[titulo.split(/\s+/).pop()!]} retraso={0.15} />
          </h1>
          <Aparecer retraso={0.55}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl">
              {datos?.heroTexto || t.bajadaHero}
            </p>
          </Aparecer>
          <Aparecer retraso={0.7} className="mt-10 flex flex-wrap justify-center gap-3">
            <Boton asChild tamano="lg" className="h-14 px-8 text-base">
              <Link href={`/${pais}/productos`}>
                {t.verCatalogo} <Icono nombre="flecha" tamano={18} />
              </Link>
            </Boton>
            <Boton asChild variante="vidrio" tamano="lg" className="h-14 px-8 text-base">
              <Link href={`/${pais}/distribuidores`}>
                <Icono nombre="ubicacion" tamano={18} /> {t.encontraDistribuidor}
              </Link>
            </Boton>
          </Aparecer>
          <Aparecer retraso={0.85}>
            <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/55">
              {[
                { icono: 'garantia' as const, texto: 'Garantía de fábrica' },
                { icono: 'soporte' as const, texto: 'Soporte técnico propio' },
                { icono: 'logistica' as const, texto: 'Envíos a todo el país' },
              ].map((x) => (
                <li key={x.texto} className="flex items-center gap-2" data-anima-icono>
                  <Icono nombre={x.icono} tamano={16} className="text-marca-400" alAparecer />{' '}
                  {x.texto}
                </li>
              ))}
            </ul>
          </Aparecer>
          {logos.length >= 3 && (
            <Aparecer retraso={1} className="mt-14 w-full max-w-4xl">
              <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">
                Distribuidores oficiales
              </p>
              <LogosDistribuidores logos={logos} oscuro />
            </Aparecer>
          )}
        </div>

        <div className="contenedor relative z-10 -mb-28 sm:-mb-48">
          <Aparecer retraso={0.4} desplazamiento={40}>
            <MarcoScroll>
              <div className="relative aspect-[16/10] sm:aspect-video">
                <VideoFondo
                  src="/videos/presentacion.mp4"
                  poster="/videos/presentacion.webp"
                  className="absolute inset-0 size-full"
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-grafito-950/70 py-1.5 pr-3.5 pl-2 text-xs text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:text-sm">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-celeste opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-celeste" />
                  </span>
                  Calidad de fábrica, en detalle
                </div>
              </div>
            </MarcoScroll>
          </Aparecer>
        </div>
      </section>

      {/* ───────── Cifras con foto ───────── */}
      <section className="relative bg-white pt-40 pb-24 sm:pt-64 sm:pb-32">
        <div className="contenedor">
          <TituloSeccion
            etiqueta="POWER en números"
            icono="tendencia"
            titulo="Todo lo que tu red necesita, en un solo lugar."
            resaltar={['lugar.']}
            bajada="Diseñamos y fabricamos cada línea para que el tendido, la conexión y la seguridad de tu red hablen el mismo idioma."
          />

          <Aparecer desplazamiento={40} className="mt-12 sm:mt-16">
            <div className="relative overflow-hidden rounded-3xl bg-zinc-100 sm:rounded-[2rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/fotos/productos-mesa.webp"
                alt="Cajas NAP, bobinas de cable y accesorios POWERFIBER"
                width={1800}
                height={934}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-[center_65%] brightness-110 contrast-[1.05] sm:aspect-[2/1] lg:aspect-[21/9]"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium shadow-sm backdrop-blur sm:top-6 sm:left-6">
                <span className="size-1.5 rounded-full bg-marca-500" />
                De nuestra fábrica a tu instalación
              </span>
            </div>
          </Aparecer>

          <dl className="relative z-10 mx-auto -mt-10 grid max-w-5xl grid-cols-2 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_24px_60px_-28px_rgb(17_17_19/30%)] sm:-mt-16 lg:grid-cols-4">
            {[
              { valor: productos.length, texto: `productos en ${PAISES[pais].nombre}` },
              { valor: categorias.length, texto: 'categorías' },
              { valor: distribuidores.length, texto: 'distribuidores oficiales' },
              { valor: VIDEOS.length, texto: 'videos de capacitación' },
            ].map((c, i) => (
              <div
                key={c.texto}
                className={cn(
                  'flex flex-col items-center justify-center px-4 py-7 text-center sm:py-9',
                  i % 2 === 1 && 'border-l border-zinc-100',
                  i >= 2 && 'border-t border-zinc-100 lg:border-t-0',
                  i === 2 && 'lg:border-l',
                )}
              >
                <dd className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  <Contador valor={c.valor} />
                  <span className="text-marca-500">+</span>
                </dd>
                <dt className="mt-1.5 text-sm text-zinc-500">{c.texto}</dt>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icono: 'garantia' as const,
                titulo: 'Garantía de fábrica',
                texto: 'Cada producto respaldado por quien lo fabrica.',
              },
              {
                icono: 'cajas' as const,
                titulo: 'Stock propio',
                texto: 'Depósito con disponibilidad permanente.',
              },
              {
                icono: 'logistica' as const,
                titulo: 'Envíos a todo el país',
                texto: 'Llegamos a cada provincia con tu pedido.',
              },
              {
                icono: 'soporte' as const,
                titulo: 'Soporte técnico',
                texto: 'Te acompañamos antes y después de comprar.',
              },
            ].map((x, i) => (
              <Aparecer key={x.titulo} retraso={i * 0.06} data-anima-icono>
                <div className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-marca-50 text-marca-600">
                    <Icono nombre={x.icono} tamano={20} alAparecer />
                  </span>
                  <div>
                    <div className="font-semibold">{x.titulo}</div>
                    <div className="mt-1 text-sm leading-relaxed text-zinc-500">{x.texto}</div>
                  </div>
                </div>
              </Aparecer>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Cinta de productos ───────── */}
      <section
        aria-label="Algunos de nuestros productos"
        className="overflow-hidden border-y border-zinc-100 bg-zinc-50/50 py-10"
      >
        <div className="space-y-4">
          {[cinta.slice(0, 14), cinta.slice(14)].map((fila, n) => (
            <Marquesina
              key={n}
              duracion={n ? 70 : 60}
              invertir={n === 1}
              repetir={2}
              className="[--hueco:1rem]"
            >
              {fila.map((p) => (
                <Link
                  key={p.slug}
                  href={`/${pais}/producto/${p.slug}`}
                  className="group flex w-72 shrink-0 items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white p-2 pr-4 transition hover:border-marca-300 hover:shadow-tarjeta-hover"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.imagen}
                    alt=""
                    width={64}
                    height={64}
                    loading="lazy"
                    className="size-16 shrink-0 rounded-xl bg-zinc-50 object-contain p-1 transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm leading-snug font-medium">
                      {p.nombre}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[11px] text-zinc-400">
                      {p.modelo}
                    </span>
                  </span>
                </Link>
              ))}
            </Marquesina>
          ))}
        </div>
      </section>

      {/* ───────── Categorías ───────── */}
      <section className="contenedor py-24 sm:py-32">
        <TituloSeccion
          etiqueta="Catálogo"
          icono="grilla"
          titulo={t.explora}
          resaltar={[t.explora.split(' ').pop()!]}
          bajada="Desde la bobina de ADSS hasta el último patchcord: cada categoría con stock y ficha técnica."
          acciones={
            <Boton asChild variante="borde" tamano="lg">
              <Link href={`/${pais}/productos`}>
                {t.verCatalogo} <Icono nombre="flecha" tamano={18} />
              </Link>
            </Boton>
          }
        />
        <div className="mt-12">
          <GrillaCategorias pais={pais} marcas={marcas} />
        </div>
      </section>

      {/* ───────── Marcas ───────── */}
      <section className="bg-zinc-50 py-24 sm:py-32">
        <div className="contenedor">
          <TituloSeccion
            etiqueta="Nuestras marcas"
            icono="capas"
            titulo="Tres marcas. Una sola red."
            resaltar={['red.']}
            bajada="Desde el tendido de fibra hasta la cámara que la vigila: todo lo que tu red necesita, diseñado para trabajar junto."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
            {marcas.map((m, i) => (
              <Aparecer
                key={m.id}
                retraso={i * 0.1}
                className={cn(i === 0 && 'lg:col-span-2 lg:row-span-2', 'flex [&>article]:flex-1')}
              >
                <TarjetaMarca marca={m} pais={pais} grande={i === 0} verbo={t.conoce} />
              </Aparecer>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Banners ───────── */}
      <section className="overflow-hidden py-20 sm:pt-28 sm:pb-24">
        <CarruselBanners
          banners={banners}
          encabezado={
            <TituloSeccion
              etiqueta="Destacados"
              icono="nuevo"
              titulo="Lo último de POWER."
              resaltar={['POWER.']}
            />
          }
        />
      </section>

      {/* ───────── Novedades ───────── */}
      {destacados.length > 0 && (
        <section
          id="novedades"
          className="relative isolate scroll-mt-28 overflow-hidden bg-zinc-50 py-24 sm:py-32"
        >
          <div
            aria-hidden
            className="fondo-grilla absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
          />
          <div className="contenedor">
            <Carrusel
              titulo={
                <div data-anima-icono>
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-marca-600 uppercase">
                    <Icono nombre="nuevo" tamano={16} alAparecer /> Nuevos ingresos
                  </div>
                  <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
                    <TextoRevelado texto={t.descubri} enVista />
                  </h2>
                </div>
              }
              acciones={
                <Link
                  href={`/${pais}/productos`}
                  className="mr-2 hidden items-center gap-1 text-sm font-medium text-marca-600 hover:text-marca-700 sm:inline-flex"
                >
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

      {/* ───────── Capacitación ───────── */}
      <section className="grano relative isolate overflow-hidden bg-grafito-950 py-24 text-white sm:py-32">
        <div
          aria-hidden
          className="absolute -top-32 right-0 -z-10 h-96 w-[50rem] rounded-full bg-marca-500/20 blur-[140px]"
        />
        <div
          aria-hidden
          className="fondo-grilla absolute inset-0 -z-10 [--color-grilla:rgb(255_255_255/4%)] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
        <div className="contenedor">
          <TituloSeccion
            oscuro
            etiqueta="Capacitación"
            icono="capacitacion"
            titulo={t.aprende}
            resaltar={['POWER']}
            bajada="Tutoriales y webinars hechos por nuestro equipo técnico para instalar mejor, más rápido y sin errores."
            acciones={
              <>
                <Boton asChild tamano="lg">
                  <Link href={`/${pais}/capacitacion`}>
                    {t.verVideos} <Icono nombre="flecha" tamano={18} />
                  </Link>
                </Boton>
                <Boton asChild variante="vidrio" tamano="lg">
                  <a href={CANAL_YOUTUBE} target="_blank" rel="noopener">
                    <Icono nombre="youtube" tamano={18} /> YouTube
                  </a>
                </Boton>
              </>
            }
          />
          <Aparecer className="mt-12">
            <VideosDestacados videos={VIDEOS.filter((v) => v.destacado)} />
          </Aparecer>
        </div>
      </section>

      {/* ───────── Por qué POWER ───────── */}
      <section className="contenedor py-24 sm:py-36">
        <PasosScroll
          titulo="Más que productos, un equipo."
          bajada="Te acompañamos en cada etapa de tu red, desde el primer presupuesto hasta después de la instalación."
          pasos={PASOS}
          imagen="/img/fotos/stand.webp"
        />
      </section>

      {/* ───────── Distribuidores ───────── */}
      {distribuidores.length > 0 && (
        <section className="contenedor pb-24 sm:pb-32">
          <div className={cn('grid gap-4', logos.length >= 2 && 'lg:grid-cols-[1.1fr_1fr]')}>
            <Aparecer className="flex">
              <div className="grano relative isolate flex flex-1 flex-col overflow-hidden rounded-[2rem] bg-grafito-950 p-8 text-white sm:p-12">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/fotos/ciudad-noche.webp"
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover opacity-60"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-tr from-grafito-950 via-grafito-950/70 to-marca-900/30"
                />
                <div
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-marca-300 uppercase backdrop-blur"
                  data-anima-icono
                >
                  <Icono nombre="ubicacion" tamano={14} alAparecer /> Red oficial
                </div>
                <h2 className="mt-6 max-w-md text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">
                  Distribuidores en {PAISES[pais].nombre}
                </h2>
                <p className="mt-4 max-w-md text-lg text-white/60">
                  {voseo ? 'Comprá' : 'Compra'} productos originales, con stock y soporte en tu
                  zona.
                </p>
                <dl className="mt-auto grid grid-cols-2 gap-6 pt-12">
                  <div>
                    <dd className="font-display text-5xl font-semibold">
                      <Contador valor={distribuidores.length} />
                    </dd>
                    <dt className="mt-1 text-sm text-white/50">distribuidores</dt>
                  </div>
                  {localidades > 1 && (
                    <div>
                      <dd className="font-display text-5xl font-semibold">
                        <Contador valor={localidades} />
                      </dd>
                      <dt className="mt-1 text-sm text-white/50">localidades</dt>
                    </div>
                  )}
                </dl>
                <Boton asChild tamano="lg" className="mt-8 w-fit">
                  <Link href={`/${pais}/distribuidores`}>
                    {t.encontraDistribuidor} <Icono nombre="flecha" tamano={18} />
                  </Link>
                </Boton>
              </div>
            </Aparecer>
            {logos.length >= 2 && (
              <div className="grid grid-cols-2 gap-4">
                {logos.slice(0, 8).map((l, i) => (
                  <Aparecer key={l.nombre} retraso={i * 0.05} className="flex">
                    <Link
                      href={`/${pais}/distribuidores`}
                      className="group flex flex-1 items-center justify-center rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-marca-200 hover:shadow-tarjeta-hover"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={l.src}
                        alt={l.nombre}
                        loading="lazy"
                        className="max-h-12 w-auto max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    </Link>
                  </Aparecer>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───────── Preguntas frecuentes ───────── */}
      <section className="border-t border-zinc-100 bg-zinc-50/60 py-24 sm:py-32">
        <div className="contenedor grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <TituloSeccion
              etiqueta="Preguntas frecuentes"
              icono="pregunta"
              titulo={t.tenes}
              resaltar={[t.tenes.split(' ').pop()!]}
            />
            <Aparecer retraso={0.2} className="mt-8">
              <div
                className="flex items-center gap-4 rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-tarjeta"
                data-anima-icono
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-marca-500 text-white">
                  <Icono nombre="soporte" tamano={22} alAparecer />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{t.hablemos}</p>
                  <p className="text-sm text-zinc-500">Asesoramiento técnico y cotizaciones</p>
                </div>
                {wa ? (
                  <Boton asChild variante="whatsapp" tamano="icono" aria-label="WhatsApp">
                    <a href={wa} target="_blank" rel="noopener">
                      <Icono nombre="whatsapp" tamano={20} />
                    </a>
                  </Boton>
                ) : datos?.email ? (
                  <Boton asChild tamano="icono" aria-label="Email">
                    <a href={`mailto:${datos.email}`}>
                      <Icono nombre="email" tamano={20} />
                    </a>
                  </Boton>
                ) : null}
              </div>
            </Aparecer>
          </div>
          <Aparecer retraso={0.1}>
            <Preguntas preguntas={preguntas} />
          </Aparecer>
        </div>
      </section>

      {/* ───────── Llamado final ───────── */}
      <section className="bg-zinc-50/60 px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="grano relative isolate overflow-hidden rounded-[2rem] bg-grafito-950 px-6 py-24 text-center text-white sm:rounded-[2.5rem] sm:py-36">
          <VideoFondo
            src="/videos/fibra.mp4"
            poster="/videos/fibra.webp"
            className="absolute inset-0 -z-20 size-full opacity-60"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(17_17_19/30%),rgb(17_17_19/92%)_75%)]"
          />
          <h2 className="mx-auto max-w-4xl text-4xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
            <TextoRevelado texto="¿Listo para potenciar tu red?" resaltar={['red?']} enVista />
          </h2>
          <Aparecer retraso={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">{t.ctaTexto}</p>
          </Aparecer>
          <Aparecer retraso={0.3} className="mt-10 flex flex-wrap justify-center gap-3">
            {wa && (
              <Boton asChild variante="whatsapp" tamano="lg" className="h-14 px-8 text-base">
                <a href={wa} target="_blank" rel="noopener">
                  <Icono nombre="whatsapp" tamano={20} /> {t.escribinos} por WhatsApp
                </a>
              </Boton>
            )}
            <Boton asChild variante="vidrio" tamano="lg" className="h-14 px-8 text-base">
              <Link href={`/${pais}/productos`}>
                {t.verCatalogo} <Icono nombre="flecha" tamano={18} />
              </Link>
            </Boton>
          </Aparecer>
        </div>
      </section>
    </>
  )
}
