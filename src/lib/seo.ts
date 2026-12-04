import type { Metadata } from 'next'
import { CODIGOS_PAIS, PAISES, type CodigoPais } from './paises'

export const URL_SITIO =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

/**
 * URL canónica y versiones por país (hreflang) de una página.
 * `ruta` va sin el país: '' para la portada, '/productos', '/producto/x'.
 */
export function alternativas(pais: CodigoPais, ruta: string, paises: readonly CodigoPais[] = CODIGOS_PAIS): Metadata['alternates'] {
  const languages: Record<string, string> = {}
  for (const p of paises) languages[PAISES[p].locale] = `/${p}${ruta}`
  if (paises.length > 1) languages['x-default'] = ruta ? `/${paises[0]}${ruta}` : '/'
  return { canonical: `/${pais}${ruta}`, languages }
}
