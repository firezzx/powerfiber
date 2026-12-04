import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { BandaAyuda } from '@/components/BandaAyuda'
import { linkWhatsApp } from '@/components/Contacto'
import { Catalogo } from '@/components/Catalogo'
import { CAMPANA_MARCA } from '@/lib/imagenes'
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
        lado={
          <div className="grid grid-cols-3 gap-3">
            {marcas.map((m) => (
              <Link
                key={m.id}
                href={`/${pais}/productos/${m.categorias[0]?.slug ?? ''}`}
                className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl bg-grafito-950 p-4 text-white shadow-tarjeta"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={(CAMPANA_MARCA[m.nombre] ?? CAMPANA_MARCA.POWERFIBER).imagen} alt="" className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-grafito-950/90 via-transparent to-transparent" />
                <span className="font-mono text-xs text-white/70">{m.cantidad} productos</span>
                <span className="font-semibold">{m.nombre}</span>
              </Link>
            ))}
          </div>
        }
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
