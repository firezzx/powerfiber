import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Catalogo } from '@/components/Catalogo'
import { menuCatalogo } from '@/lib/catalogo'
import { obtenerCategorias, obtenerPais, productosDePais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { Cabecera } from '../Cabecera'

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
      />
      <section className="contenedor py-8 sm:py-12">
        <Suspense>
          <Catalogo productos={deCategoria} pais={pais} placeholder={textos(pais).busca} marcas={marcas} actual={categoria} total={resumenes.length} whatsapp={datos?.whatsapp?.replace(/\D/g, '')} />
        </Suspense>
      </section>
    </>
  )
}
