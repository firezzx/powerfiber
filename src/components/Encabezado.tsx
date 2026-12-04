import type { MarcaMenu } from '@/lib/catalogo'
import { PAISES, type CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'
import { Navegacion } from './Navegacion'

export function Encabezado({ pais, datos, marcas }: { pais: CodigoPais; datos: Pais | null; marcas: MarcaMenu[] }) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos, 'Hola, quiero hacer una consulta.')
  return (
    <>
      {/* Barra de anuncio */}
      <div className="relative z-50 bg-grafito-950 text-[13px] text-white/70">
        <div className="contenedor flex h-10 items-center justify-center gap-4 sm:justify-between">
          <a href="/catalogo-powerfiber.pdf" target="_blank" rel="noopener" className="group flex items-center gap-2 truncate transition hover:text-white">
            <span className="inline-flex items-center gap-1 rounded-full bg-marca-500/15 px-2 py-0.5 text-[11px] font-semibold text-marca-300 ring-1 ring-marca-400/30">
              <Icono nombre="nuevo" tamano={12} /> Nuevo
            </span>
            <span className="truncate">{pais === 'ar' ? 'Descargá' : 'Descarga'} el catálogo completo de productos</span>
            <Icono nombre="flecha" tamano={14} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <div className="hidden items-center gap-5 sm:flex">
            <span className="hidden lg:inline">
              {PAISES[pais].bandera} Sitio de <strong className="font-medium text-white">{PAISES[pais].nombre}</strong>
            </span>
            {datos?.telefono && (
              <a href={linkTelefono(datos.telefono)} className="inline-flex items-center gap-1.5 transition hover:text-white">
                <Icono nombre="telefono" tamano={13} /> {datos.telefono}
              </a>
            )}
            {datos?.email && (
              <a href={`mailto:${datos.email}`} className="hidden items-center gap-1.5 transition hover:text-white md:inline-flex">
                <Icono nombre="email" tamano={13} /> {datos.email}
              </a>
            )}
          </div>
        </div>
      </div>
      <Navegacion
        pais={pais}
        marcas={marcas}
        placeholder={t.busca}
        whatsapp={wa}
        email={datos?.email ?? undefined}
        telefono={datos?.telefono ? { texto: datos.telefono, link: linkTelefono(datos.telefono)! } : undefined}
      />
    </>
  )
}
