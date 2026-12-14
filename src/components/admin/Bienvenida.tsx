/* eslint-disable @next/next/no-img-element */
import type { ServerProps } from 'payload'
import { Icono, type NombreIcono } from '@/components/Icono'
import { CODIGOS_PAIS, PAISES } from '@/lib/paises'
import { urlTamano } from '@/lib/producto'
import type { Media, Producto } from '@/payload-types'

const ADMIN = '/admin'

/** Miniatura de un producto para la lista de recientes: la imagen subida o, si no hay, la externa. */
function miniatura(p: Producto) {
  const subida = p.imagenes?.find((i): i is Media => typeof i === 'object')
  return (
    urlTamano(subida, 'miniatura') ||
    p.imagenesExternas?.[0]?.miniatura ||
    p.imagenesExternas?.[0]?.url
  )
}

/**
 * Inicio del panel, arriba de las colecciones: saludo con el estilo del sitio, cifras del catálogo por país, accesos
 * rápidos según el rol y los últimos productos editados.
 */
export async function Bienvenida({ payload, user }: ServerProps) {
  const usuario = user as
    { nombre?: string; email?: string; rol?: string; paises?: string[] } | undefined
  const rol = usuario?.rol ?? 'editor'
  const nombre = usuario?.nombre?.split(' ')[0] || 'equipo'

  const [productos, revisar, categorias, distribuidores, imagenes, recientes, ...porPais] =
    await Promise.all([
      payload.count({ collection: 'productos' }),
      payload.count({ collection: 'productos', where: { revisar: { equals: true } } }),
      payload.count({ collection: 'categorias' }),
      payload.count({ collection: 'distribuidores' }),
      payload.count({ collection: 'media' }),
      payload.find({
        collection: 'productos',
        sort: '-updatedAt',
        limit: 6,
        depth: 1,
        draft: true,
      }),
      ...CODIGOS_PAIS.map((c) =>
        payload.count({
          collection: 'productos',
          where: { [`paises.${c}.disponible`]: { equals: true } },
        }),
      ),
    ])

  const accesos: {
    href: string
    icono: NombreIcono
    titulo: string
    texto: string
    externo?: boolean
  }[] =
    rol === 'editor-pais'
      ? [
          {
            href: `${ADMIN}/collections/paises`,
            icono: 'web',
            titulo: 'Datos de mi país',
            texto: 'Contacto, portada y destacados',
          },
          {
            href: `${ADMIN}/collections/distribuidores`,
            icono: 'ubicacion',
            titulo: 'Distribuidores',
            texto: 'Alta y edición de la red',
          },
          {
            href: '/',
            icono: 'externo',
            titulo: 'Ver el sitio',
            texto: 'Abrir en otra pestaña',
            externo: true,
          },
        ]
      : [
          {
            href: `${ADMIN}/collections/productos/create`,
            icono: 'mas',
            titulo: 'Nuevo producto',
            texto: 'Cargar ficha, fotos y datasheet',
          },
          {
            href: `${ADMIN}/collections/productos?where[revisar][equals]=true`,
            icono: 'aviso',
            titulo: 'Para revisar',
            texto: revisar.totalDocs
              ? `${revisar.totalDocs} productos con datos a confirmar`
              : 'No hay pendientes',
          },
          {
            href: `${ADMIN}/collections/media/create`,
            icono: 'descarga',
            titulo: 'Subir imágenes',
            texto: 'Fotos para productos y banners',
          },
          {
            href: '/',
            icono: 'externo',
            titulo: 'Ver el sitio',
            texto: 'Abrir en otra pestaña',
            externo: true,
          },
        ]

  const cifras = [
    { valor: productos.totalDocs, texto: 'productos', href: `${ADMIN}/collections/productos` },
    { valor: categorias.totalDocs, texto: 'categorías', href: `${ADMIN}/collections/categorias` },
    {
      valor: distribuidores.totalDocs,
      texto: 'distribuidores',
      href: `${ADMIN}/collections/distribuidores`,
    },
    { valor: imagenes.totalDocs, texto: 'imágenes', href: `${ADMIN}/collections/media` },
  ]

  return (
    <div className="pf-inicio">
      <section className="pf-hero">
        <div className="pf-hero__grilla" aria-hidden />
        <div className="pf-hero__luz" aria-hidden />
        <div className="pf-hero__texto">
          <span className="pf-etiqueta">
            <span className="pf-punto" /> Panel <span className="pf-power">POWER</span>FIBER
          </span>
          <h1>
            Hola, <span className="pf-degrade">{nombre}</span>.
          </h1>
          <p>
            Desde acá cargás productos, categorías, distribuidores y los datos de cada país. Los
            cambios se publican en el sitio en segundos.
          </p>
        </div>
        <div className="pf-paises">
          {CODIGOS_PAIS.map((c, i) => (
            <a key={c} className="pf-pais" href={`/${c}`} target="_blank" rel="noopener">
              <span className="pf-pais__nombre">{PAISES[c].nombre}</span>
              <span className="pf-pais__valor">{porPais[i].totalDocs}</span>
              <span className="pf-pais__texto">productos visibles</span>
            </a>
          ))}
        </div>
      </section>

      <div className="pf-accesos">
        {accesos.map((a) => (
          <a
            key={a.titulo}
            href={a.href}
            className="pf-acceso"
            target={a.externo ? '_blank' : undefined}
            rel={a.externo ? 'noopener' : undefined}
          >
            <span className="pf-acceso__icono">
              <Icono nombre={a.icono} tamano={20} />
            </span>
            <span>
              <span className="pf-acceso__titulo">{a.titulo}</span>
              <span className="pf-acceso__texto">{a.texto}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="pf-fila">
        <div className="pf-cifras">
          {cifras.map((c) => (
            <a key={c.texto} href={c.href} className="pf-cifra">
              <span className="pf-cifra__valor">{c.valor}</span>
              <span className="pf-cifra__texto">{c.texto}</span>
            </a>
          ))}
        </div>

        {recientes.docs.length > 0 && (
          <div className="pf-recientes">
            <div className="pf-recientes__titulo">
              <span>Editados hace poco</span>
              <a href={`${ADMIN}/collections/productos`}>Ver todos</a>
            </div>
            <ul>
              {recientes.docs.map((p) => {
                const img = miniatura(p)
                return (
                  <li key={p.id}>
                    <a href={`${ADMIN}/collections/productos/${p.id}`}>
                      <span className="pf-recientes__img">
                        {img ? <img src={img} alt="" loading="lazy" /> : null}
                      </span>
                      <span className="pf-recientes__nombre">
                        {p.nombre}
                        <span>{p.modelo}</span>
                      </span>
                      {p._status === 'draft' && <span className="pf-chip">Borrador</span>}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
