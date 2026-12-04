import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import { Encabezado } from '@/components/Encabezado'
import { Pie } from '@/components/Pie'
import { ScrollSuave } from '@/components/ScrollSuave'
import { menuCatalogo } from '@/lib/catalogo'
import { obtenerPais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES, esCodigoPais } from '@/lib/paises'
import { URL_SITIO } from '@/lib/seo'
import '../estilos.css'

const texto = Geist({ subsets: ['latin'], variable: '--fuente-texto', display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--fuente-mono', display: 'swap' })
// Beyonders (Darrell Flood, hawtpixel.com): se usa solo para la palabra POWER en los títulos.
const power = localFont({ src: '../fuentes/beyonders.ttf', variable: '--fuente-power', display: 'swap' })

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
  const [datos, marcas] = await Promise.all([obtenerPais(pais), menuCatalogo(pais)])
  return (
    <html lang={PAISES[pais].locale} className={`${texto.variable} ${mono.variable} ${power.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 rounded-full bg-marca-500 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Ir al contenido
        </a>
        <Encabezado pais={pais} datos={datos} marcas={marcas} />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie pais={pais} datos={datos} marcas={marcas} />
        <Toaster position="bottom-center" />
        <ScrollSuave />
      </body>
    </html>
  )
}
