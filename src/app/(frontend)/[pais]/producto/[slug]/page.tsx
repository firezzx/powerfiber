import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { linkWhatsApp } from '@/components/Contacto'
import { Icono } from '@/components/Icono'
import { TarjetaProducto } from '@/components/TarjetaProducto'
import { obtenerPais, productoPorSlug, productoPorSlugAnterior, productosDePais, todosLosSlugs } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { paisesDisponibles, productoEnPais, srcSet, urlTamano } from '@/lib/producto'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { Galeria } from './Galeria'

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
  const imagen = urlTamano(v.imagenes[0], 'grande')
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

  // Productos de la misma categoría disponibles en este país.
  const similares = categoriaPrincipal
    ? (await productosDePais(pais))
        .filter((o) => o.id !== p.id && o.categorias?.some((c) => (typeof c === 'object' ? c.id : c) === categoriaPrincipal.id))
        .slice(0, 4)
    : []

  return (
    <>
      <nav className="contenedor migas" aria-label="Ruta">
        <Link href={`/${pais}`}>Inicio</Link>
        <span aria-hidden>/</span>
        <Link href={`/${pais}/productos`}>Productos</Link>
        {categoriaPrincipal && (
          <>
            <span aria-hidden>/</span>
            <Link href={`/${pais}/productos/${categoriaPrincipal.slug}`}>{categoriaPrincipal.nombre}</Link>
          </>
        )}
      </nav>

      {!v.disponible && (
        <div className="contenedor">
          <div className="aviso" role="status" data-anima-icono>
            <Icono nombre="aviso" tamano={22} className="aviso__icono" alAparecer />
            <div>
              <p className="aviso__titulo">Este producto no se comercializa en {PAISES[pais].nombre}.</p>
              {disponibles.length > 0 && (
                <p>
                  Está disponible en{' '}
                  {disponibles.map((c, i) => (
                    <span key={c}>
                      {i > 0 && (i === disponibles.length - 1 ? ' y ' : ', ')}
                      <Link href={`/${c}/producto/${p.slug}`}>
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

      <article className={`contenedor ficha ${v.disponible ? '' : 'ficha--no-disponible'}`}>
        <Galeria
          imagenes={v.imagenes.map((m) => ({ src: urlTamano(m, 'grande')!, srcSet: srcSet(m), miniatura: urlTamano(m, 'miniatura')!, alt: m.alt }))}
          nombre={v.nombre}
        />
        <div className="ficha__info">
          {v.marca && <p className="ficha__marca">{v.marca.nombre}</p>}
          <h1 className="ficha__nombre">{v.nombre}</h1>
          <p className="ficha__modelo">
            Modelo: <strong>{p.modelo}</strong>
          </p>
          {p.descripcion && <div className="ficha__descripcion">{p.descripcion.split(/\n{2,}/).map((par, i) => <p key={i}>{par}</p>)}</div>}

          <div className="ficha__disponibilidad" aria-label="Disponibilidad por país">
            {CODIGOS_PAIS.map((c) => (
              <span key={c} className={`pastilla ${p.paises?.[c]?.disponible ? 'pastilla--si' : 'pastilla--no'}`} data-anima-icono>
                <Icono nombre={p.paises?.[c]?.disponible ? 'si' : 'no'} tamano={14} />
                {PAISES[c].bandera} {PAISES[c].nombre}: {p.paises?.[c]?.disponible ? 'disponible' : 'no disponible'}
              </span>
            ))}
          </div>

          {v.disponible && (
            <div className="ficha__acciones">
              {wa ? (
                <a href={wa} className="boton boton--grande boton--whatsapp" target="_blank" rel="noopener">
                  <Icono nombre="whatsapp" /> {t.pediCotizacion}
                </a>
              ) : (
                datos?.email && (
                  <a href={`mailto:${datos.email}?subject=${encodeURIComponent(`Cotización ${p.modelo}`)}`} className="boton boton--grande">
                    <Icono nombre="email" /> {t.pediCotizacion}
                  </a>
                )
              )}
              {v.datasheetUrl && (
                <a href={v.datasheetUrl} className="boton boton--grande boton--borde" target="_blank" rel="noopener">
                  <Icono nombre="descarga" /> Descargar datasheet
                </a>
              )}
            </div>
          )}
        </div>
      </article>

      {v.especificaciones.length > 0 && (
        <section className="contenedor seccion seccion--compacta">
          <h2 className="seccion__titulo">Información técnica</h2>
          <table className="tabla-specs">
            <tbody>
              {v.especificaciones.map((s, i) => (
                <tr key={i}>
                  <th scope="row">{s.nombre}</th>
                  <td>{s.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {similares.length > 0 && (
        <section className="seccion seccion--gris">
          <div className="contenedor">
            <h2 className="seccion__titulo">
              {v.disponible ? 'Productos relacionados' : `Productos similares en ${PAISES[pais].nombre}`}
            </h2>
            <div className="grilla-productos">
              {similares.map((o) => (
                <TarjetaProducto key={o.id} p={resumir(o, pais)} pais={pais} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
