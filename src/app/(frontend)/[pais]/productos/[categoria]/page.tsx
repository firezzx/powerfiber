import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Catalogo } from '@/components/Catalogo'
import { obtenerCategorias, productosDePais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../../resumen'
import { FiltroCategorias } from '../FiltroCategorias'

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
  const [productos, categorias] = await Promise.all([productosDePais(pais), obtenerCategorias()])
  const cat = categorias.find((c) => c.slug === categoria)
  if (!cat) notFound()
  const resumenes = productos.map((p) => resumir(p, pais))
  const deCategoria = resumenes.filter((r) => r.categorias.includes(categoria))
  return (
    <section className="seccion contenedor">
      <h1 className="titulo-pagina">{cat.nombre}</h1>
      <p className="bajada-pagina">
        {deCategoria.length
          ? `${deCategoria.length} productos de ${cat.nombre} disponibles en ${PAISES[pais].nombre}.`
          : `Por ahora no hay productos de ${cat.nombre} en ${PAISES[pais].nombre}.`}
      </p>
      <FiltroCategorias pais={pais} categorias={categorias} resumenes={resumenes} actual={categoria} />
      <Suspense>
        <Catalogo productos={deCategoria} pais={pais} placeholder={textos(pais).busca} />
      </Suspense>
    </section>
  )
}
