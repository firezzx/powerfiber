import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { BandaAyuda } from '@/components/BandaAyuda'
import { GrillaVideos } from '@/components/capacitacion/Videos'
import { linkWhatsApp } from '@/components/Contacto'
import { Catalogo } from '@/components/Catalogo'
import { TituloSeccion } from '@/components/portada/TituloSeccion'
import { videosDeCategorias } from '@/lib/capacitacion'
import { BANNER_CATEGORIA } from '@/lib/imagenes'
import { menuCatalogo } from '@/lib/catalogo'
import { obtenerCategorias, obtenerPais, productosDePais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { Cabecera } from '../Cabecera'
import { Mosaico } from '../Mosaico'

type Props = { params: Promise<{ pais: CodigoPais; categoria: string }> }

export async function generateStaticParams() {
  const categorias = await obtenerCategorias()
  return CODIGOS_PAIS.flatMap((pais) => categorias.map((c) => ({ pais, categoria: c.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais, categoria } = await params
  const cat = (await obtenerCategorias()).find((c) => c.slug === categoria)
  return { title: cat?.nombre ?? 'Productos', alternates: alternativas(pais, `/productos/${categoria}`) }
}

export default async function PaginaCategoria({ params }: Props) {
  const { pais, categoria } = await params
  const [productos, categorias, marcas, datos] = await Promise.all([productosDePais(pais), obtenerCategorias(), menuCatalogo(pais), obtenerPais(pais)])
  const cat = categorias.find((c) => c.slug === categoria)
  if (!cat) notFound()
  const resumenes = productos.map((p) => resumir(p, pais))
  const deCategoria = resumenes.filter((r) => r.categorias.includes(categoria))
  const marca = typeof cat.marca === 'object' ? cat.marca?.nombre : undefined
  const videos = videosDeCategorias([categoria]).slice(0, 3)
  return (
    <>
      <Cabecera
        pais={pais}
        titulo={<span className="capitalize">{cat.nombre.toLowerCase()}</span>}
        bajada={
          deCategoria.length
            ? `${deCategoria.length} ${deCategoria.length === 1 ? 'producto' : 'productos'}${marca ? ` ${marca}` : ''} disponibles en ${PAISES[pais].nombre}.`
            : `Por ahora no hay productos de esta categoría en ${PAISES[pais].nombre}.`
        }
        migas={[{ texto: 'Productos', href: `/${pais}/productos` }, { texto: cat.nombre }]}
        imagen={BANNER_CATEGORIA[categoria]}
        lado={<Mosaico pais={pais} productos={deCategoria} />}
      />
      <section className="contenedor py-8 sm:py-12">
        <Suspense>
          <Catalogo productos={deCategoria} pais={pais} placeholder={textos(pais).busca} marcas={marcas} actual={categoria} total={resumenes.length} whatsapp={datos?.whatsapp?.replace(/\D/g, '')} />
        </Suspense>
      </section>
      {videos.length > 0 && (
        <section className="border-t border-zinc-100 bg-zinc-50/60 py-16 sm:py-24">
          <div className="contenedor">
            <TituloSeccion etiqueta="Capacitación" icono="capacitacion" titulo={`Videos sobre ${cat.nombre.toLowerCase()}`} resaltar={[cat.nombre.toLowerCase().split(' ').pop()!]} className="mb-10" />
            <GrillaVideos videos={videos} filtros={false} />
          </div>
        </section>
      )}
      <BandaAyuda pais={pais} whatsapp={linkWhatsApp(datos, `Hola, quiero consultar por productos de ${cat.nombre}.`)} email={datos?.email} />
    </>
  )
}
