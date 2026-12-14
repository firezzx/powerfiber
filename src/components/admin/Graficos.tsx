/* eslint-disable @next/next/no-img-element */

/** Logo del panel (pantalla de ingreso): la versión blanca, porque esa pantalla tiene el fondo oscuro de la marca. */
export function LogoAdmin() {
  return (
    <div className="pf-logo">
      <img src="/marcas/powerfiber-blanco.webp" alt="POWERFIBER" width={200} height={85} />
      <span className="pf-logo__bajada">Panel de administración</span>
    </div>
  )
}

/** Ícono del panel (barra superior): el isotipo de la marca. */
export function IconoAdmin() {
  return (
    <img src="/marcas/isotipo.png" alt="POWERFIBER" width={26} height={26} className="pf-icono" />
  )
}
