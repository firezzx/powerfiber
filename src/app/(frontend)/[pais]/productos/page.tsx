import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BandaAyuda } from '@/components/BandaAyuda'
import { linkWhatsApp } from '@/components/Contacto'
import { Catalogo } from '@/components/Catalogo'
import { menuCatalogo } from '@/lib/catalogo'
import { obtenerPais, productosDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import { resumir } from '../../resumen'
import { Cabecera } from './Cabecera'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { title: 'Productos', alternates: alternativas(pais, '/productos') }
}

export default async function PaginaProductos({ params }: Props) {
  const { pais } = await params
  const [productos, marcas, datos] = await Promise.all([productosDePais(pais), menuCatalogo(pais), obtenerPais(pais)])
  const resumenes = productos.map((p) => resumir(p, pais))
  return (
    <>
      <Cabecera
        pais={pais}
        titulo={`Productos en ${PAISES[pais].nombre}`}
        bajada={`Todos los productos que se venden en ${PAISES[pais].nombre}. ${textos(pais).cambiaPais}`}
        migas={[{ texto: 'Productos' }]}
      />
      <section className="contenedor py-8 sm:py-12">
        <Suspense>
          <Catalogo productos={resumenes} pais={pais} placeholder={textos(pais).busca} marcas={marcas} total={resumenes.length} whatsapp={datos?.whatsapp?.replace(/\D/g, '')} />
        </Suspense>
      </section>
      <BandaAyuda pais={pais} whatsapp={linkWhatsApp(datos, 'Hola, necesito asesoramiento para elegir productos.')} email={datos?.email} />
    </>
  )
}
