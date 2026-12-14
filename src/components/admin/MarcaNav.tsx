/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'

/** Logo arriba del menú lateral del panel, como en el pie del sitio. */
export function MarcaNav() {
  return (
    <Link className="pf-marca-nav" href="/admin" aria-label="Inicio del panel">
      <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={140} height={40} />
      <span>Panel</span>
    </Link>
  )
}
