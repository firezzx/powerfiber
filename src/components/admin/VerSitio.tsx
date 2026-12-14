import { Icono } from '@/components/Icono'

/** Link al sitio público al pie de la navegación del panel. */
export function VerSitio() {
  return (
    <a className="pf-ver-sitio" href="/" target="_blank" rel="noopener">
      <Icono nombre="externo" tamano={16} />
      Ver el sitio
    </a>
  )
}
