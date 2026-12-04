import type { Metadata } from 'next'
import Link from 'next/link'
import { Icono } from '@/components/Icono'
import { TarjetaProducto } from '@/components/TarjetaProducto'
import { obtenerCategorias, obtenerMarcas, obtenerPais, productosDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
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

const SERVICIOS = [
  { icono: 'capacitacion' as const, titulo: 'Capacitaciones', texto: 'Cursos y webinars para que tu equipo instale y mantenga redes de fibra con confianza.' },
  { icono: 'soporte' as const, titulo: 'Soporte y call center', texto: 'Asesoramiento técnico antes y después de la compra.' },
  { icono: 'logistica' as const, titulo: 'Logística y despacho', texto: 'Stock disponible y envíos a todo el país.' },
  { icono: 'garantia' as const, titulo: 'Garantía y servicio técnico', texto: 'Respaldo directo de fábrica en todos nuestros productos.' },
]

export default async function Portada({ params }: Props) {
  const { pais } = await params
  const t = textos(pais)
  const [datos, productos, marcas, categorias] = await Promise.all([
    obtenerPais(pais),
    productosDePais(pais),
    obtenerMarcas(),
    obtenerCategorias(),
  ])

  const idsDestacados = (datos?.destacados ?? []).map((d) => (typeof d === 'object' ? d.id : d))
  const destacados = (idsDestacados.length
    ? productos.filter((p) => idsDestacados.includes(p.id))
    : productos.filter((p) => p.nuevo || p.destacado)
  ).slice(0, 8)

  // Solo categorías con productos en este país.
  const conteo = new Map<number, number>()
  for (const p of productos) for (const c of p.categorias ?? []) {
    const id = typeof c === 'object' ? c.id : c
    conteo.set(id, (conteo.get(id) ?? 0) + 1)
  }

  return (
    <>
      <section className="hero">
        <div className="contenedor hero__interior">
          <p className="hero__sobretitulo">POWERFIBER {PAISES[pais].nombre}</p>
          <h1 className="hero__titulo">{datos?.heroTitulo || t.unite}</h1>
          {datos?.heroTexto && <p className="hero__texto">{datos.heroTexto}</p>}
          <div className="hero__acciones">
            <Link href={`/${pais}/productos`} className="boton boton--grande">
              {t.verCatalogo} <Icono nombre="flecha" />
            </Link>
            <Link href={`/${pais}/distribuidores`} className="boton boton--grande boton--claro">
              <Icono nombre="ubicacion" /> {t.encontraDistribuidor}
            </Link>
          </div>
          <dl className="hero__cifras">
            <div><dt>Productos en {PAISES[pais].nombre}</dt><dd>{productos.length}</dd></div>
            <div><dt>Marcas</dt><dd>{marcas.length}</dd></div>
            <div><dt>Categorías</dt><dd>{conteo.size}</dd></div>
          </dl>
        </div>
      </section>

      <section className="seccion contenedor">
        <h2 className="seccion__titulo">Nuestras marcas</h2>
        <div className="marcas">
          {marcas.map((m) => {
            const cats = categorias.filter((c) => (typeof c.marca === 'object' ? c.marca?.id : c.marca) === m.id && conteo.has(c.id))
            return (
              <article key={m.id} className="marca">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_MARCA[m.nombre]} alt={m.nombre} width={200} height={30} className="marca__logo" />
                {m.bajada && <p className="marca__bajada">{m.bajada}</p>}
                <ul className="marca__categorias">
                  {cats.map((c) => (
                    <li key={c.id}>
                      <Link href={`/${pais}/productos/${c.slug}`}>
                        {c.nombre} <span>{conteo.get(c.id)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="seccion seccion--gris">
          <div className="contenedor">
            <div className="seccion__cabecera">
              <h2 className="seccion__titulo seccion__titulo--icono" data-anima-icono>
                <Icono nombre="nuevo" tamano={26} alAparecer /> {t.descubri}
              </h2>
              <Link href={`/${pais}/productos`} className="link-flecha">
                Ver todos <Icono nombre="flecha" />
              </Link>
            </div>
            <div className="grilla-productos">
              {destacados.map((p) => (
                <TarjetaProducto key={p.id} p={resumir(p, pais)} pais={pais} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="seccion contenedor">
        <h2 className="seccion__titulo">El servicio, nuestra pasión</h2>
        <div className="servicios">
          {SERVICIOS.map(({ icono, titulo, texto }) => (
            <article key={titulo} className="servicio" data-anima-icono>
              <Icono nombre={icono} tamano={30} className="servicio__icono" alAparecer />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
