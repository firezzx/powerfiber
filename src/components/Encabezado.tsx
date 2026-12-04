import type { MarcaMenu } from '@/lib/catalogo'
import type { CodigoPais } from '@/lib/paises'
import { textos } from '@/lib/textos'
import type { Pais } from '@/payload-types'
import { linkTelefono, linkWhatsApp } from './Contacto'
import { Icono } from './Icono'
import { Navegacion } from './Navegacion'

export function Encabezado({
  pais,
  datos,
  marcas,
}: {
  pais: CodigoPais
  datos: Pais | null
  marcas: MarcaMenu[]
}) {
  const t = textos(pais)
  const wa = linkWhatsApp(datos, 'Hola, quiero hacer una consulta.')
  return (
    <>
      {/* Barra de anuncio: una sola línea, centrada */}
      <a
        href="/catalogo-powerfiber.pdf"
        target="_blank"
        rel="noopener"
        className="group relative z-50 flex h-9 items-center justify-center gap-2 bg-grafito-950 px-4 text-[13px] text-white/70 transition hover:text-white"
      >
        <span className="font-semibold text-marca-300">Nuevo</span>
        <span className="truncate">
          {pais === 'ar' ? 'Descargá' : 'Descarga'} el catálogo completo de productos
        </span>
        <Icono
          nombre="flecha"
          tamano={14}
          className="shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </a>
      <Navegacion
        pais={pais}
        marcas={marcas}
        placeholder={t.busca}
        whatsapp={wa}
        email={datos?.email ?? undefined}
        telefono={
          datos?.telefono
            ? { texto: datos.telefono, link: linkTelefono(datos.telefono)! }
            : undefined
        }
      />
    </>
  )
}
