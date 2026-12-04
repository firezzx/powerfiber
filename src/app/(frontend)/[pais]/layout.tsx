import type { Metadata, Viewport } from 'next'
import { DM_Sans, Poppins } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Encabezado } from '@/components/Encabezado'
import { Pie } from '@/components/Pie'
import { obtenerPais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, esCodigoPais } from '@/lib/paises'
import { URL_SITIO } from '@/lib/seo'
import '../estilos.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--fuente-texto', display: 'swap' })
const poppins = Poppins({ subsets: ['latin'], weight: ['600'], variable: '--fuente-titulos', display: 'swap' })

export const generateStaticParams = () => CODIGOS_PAIS.map((pais) => ({ pais }))

export async function generateMetadata({ params }: { params: Promise<{ pais: string }> }): Promise<Metadata> {
  const { pais } = await params
  const nombre = esCodigoPais(pais) ? PAISES[pais].nombre : ''
  return {
    metadataBase: new URL(URL_SITIO),
    title: { default: `Soluciones para tu ISP · POWERFIBER ${nombre}`, template: `%s · POWERFIBER ${nombre}` },
    description: 'Fibra óptica, cableado estructurado y cámaras HD para ISPs e instaladores.',
    icons: { icon: '/favicon.svg' },
  }
}

export const viewport: Viewport = { themeColor: '#0098DA' }

export default async function LayoutPais({ children, params }: { children: ReactNode; params: Promise<{ pais: string }> }) {
  const { pais } = await params
  if (!esCodigoPais(pais)) notFound()
  const datos = await obtenerPais(pais)
  return (
    <html lang={PAISES[pais].locale} className={`${dmSans.variable} ${poppins.variable}`}>
      <body>
        <a href="#contenido" className="saltar">Ir al contenido</a>
        <Encabezado pais={pais} datos={datos} />
        <main id="contenido">{children}</main>
        <Pie pais={pais} datos={datos} />
      </body>
    </html>
  )
}
