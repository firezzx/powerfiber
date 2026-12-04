'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Icono } from './Icono'
import { COOKIE_PAIS, CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'

/** Cambia de país sin perder la página: /pe/producto/x → /ec/producto/x. */
export function SelectorPais({ actual }: { actual: CodigoPais }) {
  const router = useRouter()
  const pathname = usePathname()

  function cambiar(nuevo: CodigoPais) {
    document.cookie = `${COOKIE_PAIS}=${nuevo}; path=/; max-age=31536000; samesite=lax`
    const resto = pathname.replace(/^\/(ar|pe|ec)(?=\/|$)/, '')
    router.push(`/${nuevo}${resto}${window.location.search}`)
  }

  return (
    <label className="selector-pais">
      <span className="sr-only">País</span>
      <select value={actual} onChange={(e) => cambiar(e.target.value as CodigoPais)} aria-label="Elegir país">
        {CODIGOS_PAIS.map((c) => (
          <option key={c} value={c}>
            {PAISES[c].bandera} {PAISES[c].nombre}
          </option>
        ))}
      </select>
      <Icono nombre="desplegar" tamano={14} className="selector-pais__flecha" />
    </label>
  )
}
