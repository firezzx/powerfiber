import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Catalogo } from '@/components/Catalogo'
import { obtenerCategorias, productosDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../resumen'
import { FiltroCategorias } from './FiltroCategorias'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { title: 'Productos', alternates: alternativas(pais, '/productos') }
}

export default async function PaginaProductos({ params }: Props) {
  const { pais } = await params
  const [productos, categorias] = await Promise.all([productosDePais(pais), obtenerCategorias()])
  const resumenes = productos.map((p) => resumir(p, pais))
  return (
    <section className="seccion contenedor">
      <h1 className="titulo-pagina">Productos en {PAISES[pais].nombre}</h1>
      <p className="bajada-pagina">
        Todos los productos que se venden en {PAISES[pais].nombre}. {textos(pais).cambiaPais}
      </p>
      <FiltroCategorias pais={pais} categorias={categorias} resumenes={resumenes} />
      <Suspense>
        <Catalogo productos={resumenes} pais={pais} placeholder={textos(pais).busca} />
      </Suspense>
    </section>
  )
}
