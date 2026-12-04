import type { Metadata } from 'next'
import { linkTelefono } from '@/components/Contacto'
import { Aparecer } from '@/components/efectos/Aparecer'
import { TarjetaFoco } from '@/components/efectos/Foco'
import { Icono } from '@/components/Icono'
import { Insignia } from '@/components/ui/insignia'
import { distribuidoresDePais } from '@/lib/datos'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { alternativas } from '@/lib/seo'
import { textos } from '@/lib/textos'
import type { Distribuidore } from '@/payload-types'
import { Cabecera } from '../productos/Cabecera'

type Props = { params: Promise<{ pais: CodigoPais }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pais } = await params
  return { title: 'Distribuidores', alternates: alternativas(pais, '/distribuidores') }
}

const dato = 'flex items-start gap-2.5 text-sm text-zinc-600'
const link = 'break-all transition hover:text-marca-600'

function Tarjeta({ d }: { d: Distribuidore }) {
  const web = d.web ? (d.web.startsWith('http') ? d.web : `https://${d.web}`) : undefined
  const iniciales = d.nombre.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return (
    <TarjetaFoco className="flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white p-6 transition hover:border-marca-200 hover:shadow-tarjeta-hover">
      <div className="relative flex items-center gap-3">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-semibold ${d.tipo === 'master' ? 'bg-gradient-to-br from-marca-500 to-celeste text-white' : 'bg-marca-50 text-marca-700'}`}>
          {iniciales || 'PF'}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-sans text-base font-semibold">{d.nombre}</h3>
          {d.localidad && <p className="truncate text-sm text-zinc-500">{d.localidad}</p>}
        </div>
      </div>
      <ul className="relative mt-5 space-y-2.5 border-t border-zinc-100 pt-5">
        {d.direccion && (
          <li className={dato} data-anima-icono><Icono nombre="ubicacion" tamano={16} className="mt-0.5 text-marca-500" /> {d.direccion}</li>
        )}
        {d.telefono && (
          <li className={dato} data-anima-icono><Icono nombre="telefono" tamano={16} className="mt-0.5 text-marca-500" /> <a href={linkTelefono(d.telefono)} className={link}>{d.telefono}</a></li>
        )}
        {d.email && (
          <li className={dato} data-anima-icono><Icono nombre="email" tamano={16} className="mt-0.5 text-marca-500" /> <a href={`mailto:${d.email}`} className={link}>{d.email}</a></li>
        )}
        {web && (
          <li className={dato} data-anima-icono><Icono nombre="web" tamano={16} className="mt-0.5 text-marca-500" /> <a href={web} target="_blank" rel="noopener" className={link}>{d.web?.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></li>
        )}
      </ul>
    </TarjetaFoco>
  )
}

function Grupo({ titulo, lista, master }: { titulo: string; lista: Distribuidore[]; master?: boolean }) {
  if (!lista.length) return null
  return (
    <div className="mt-12 first:mt-0">
      <div className="mb-6 flex items-center gap-3">
        <h2 className="text-2xl font-semibold">{titulo}</h2>
        <Insignia variante={master ? 'nuevo' : 'neutra'}>{lista.length}</Insignia>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((d, i) => (
          <Aparecer key={d.id} retraso={Math.min(i, 6) * 0.05}>
            <Tarjeta d={d} />
          </Aparecer>
        ))}
      </div>
    </div>
  )
}

export default async function PaginaDistribuidores({ params }: Props) {
  const { pais } = await params
  const lista = await distribuidoresDePais(pais)
  return (
    <>
      <Cabecera
        pais={pais}
        titulo={`Distribuidores en ${PAISES[pais].nombre}`}
        bajada={`${textos(pais).encontraDistribuidor} oficial de POWERFIBER, POWERLAN y POWERCAM.`}
        migas={[{ texto: 'Distribuidores' }]}
      />
      <section className="contenedor py-12 sm:py-16">
        <Grupo titulo="Distribuidores master" lista={lista.filter((d) => d.tipo === 'master')} master />
        <Grupo titulo="Distribuidores" lista={lista.filter((d) => d.tipo !== 'master')} />
        {lista.length === 0 && (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-200 px-6 py-20 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-marca-50 text-marca-500">
              <Icono nombre="usuarios" tamano={26} alAparecer />
            </span>
            <p className="mt-5 text-lg font-medium">Todavía no hay distribuidores cargados para {PAISES[pais].nombre}.</p>
          </div>
        )}
      </section>
    </>
  )
}
