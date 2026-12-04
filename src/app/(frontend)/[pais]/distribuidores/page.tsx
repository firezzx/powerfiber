import type { Metadata } from 'next'
import { linkTelefono } from '@/components/Contacto'
import { Icono } from '@/components/Icono'
import { distribuidoresDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import type { Distribuidore } from '@/payload-types'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { title: 'Distribuidores', alternates: alternativas(pais, '/distribuidores') }
}

function Tarjeta({ d }: { d: Distribuidore }) {
  const web = d.web ? (d.web.startsWith('http') ? d.web : `https://${d.web}`) : undefined
  return (
    <article className="distribuidor">
      <h3 className="distribuidor__nombre">{d.nombre}</h3>
      <ul className="distribuidor__datos">
        {(d.direccion || d.localidad) && (
          <li data-anima-icono><Icono nombre="ubicacion" tamano={16} /> {[d.direccion, d.localidad].filter(Boolean).join(' · ')}</li>
        )}
        {d.telefono && <li data-anima-icono><Icono nombre="telefono" tamano={16} /> <a href={linkTelefono(d.telefono)}>{d.telefono}</a></li>}
        {d.email && <li data-anima-icono><Icono nombre="email" tamano={16} /> <a href={`mailto:${d.email}`}>{d.email}</a></li>}
        {web && <li data-anima-icono><Icono nombre="web" tamano={16} /> <a href={web} target="_blank" rel="noopener">{d.web?.replace(/^https?:\/\//, '')}</a></li>}
      </ul>
    </article>
  )
}

export default async function PaginaDistribuidores({ params }: Props) {
  const { pais } = await params
  const lista = await distribuidoresDePais(pais)
  const masters = lista.filter((d) => d.tipo === 'master')
  const resto = lista.filter((d) => d.tipo !== 'master')
  return (
    <section className="seccion contenedor">
      <h1 className="titulo-pagina">Distribuidores en {PAISES[pais].nombre}</h1>
      <p className="bajada-pagina">{textos(pais).encontraDistribuidor} oficial de POWERFIBER, POWERLAN y POWERCAM.</p>
      {masters.length > 0 && (
        <>
          <h2 className="seccion__subtitulo">Distribuidores master</h2>
          <div className="grilla-distribuidores">{masters.map((d) => <Tarjeta key={d.id} d={d} />)}</div>
        </>
      )}
      {resto.length > 0 && (
        <>
          <h2 className="seccion__subtitulo">Distribuidores</h2>
          <div className="grilla-distribuidores">{resto.map((d) => <Tarjeta key={d.id} d={d} />)}</div>
        </>
      )}
      {lista.length === 0 && <p className="vacio">Todavía no hay distribuidores cargados para {PAISES[pais].nombre}.</p>}
    </section>
  )
}
