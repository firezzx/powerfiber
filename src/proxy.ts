import { NextResponse, type NextRequest } from 'next/server'
import { URL_SITIO } from './lib/seo'
import { COOKIE_PAIS, PAIS_POR_DEFECTO, esCodigoPais, type CodigoPais } from './lib/paises'

/**
 * Enrutamiento por país:
 * 1. Los subdominios viejos (pe., ec.) redirigen (301) a la página equivalente del sitio nuevo.
 * 2. La portada (/) lleva al país del visitante: el que eligió antes (cookie) o el de su ubicación.
 * 3. Una ruta sin país (links del sitio argentino viejo, como /producto/x) redirige (301) a la versión con país.
 */

const SUBDOMINIOS_ANTERIORES: Record<string, CodigoPais> = {
  'pe.power-fiber.net': 'pe',
  'www.pe.power-fiber.net': 'pe',
  'ec.power-fiber.net': 'ec',
  'www.ec.power-fiber.net': 'ec',
}

/** Categorías del sitio viejo que cambiaron de nombre. */
const CATEGORIAS_ANTERIORES: Record<string, string> = {
  cajas: 'cajas-nap',
  herramienta: 'herramientas',
  botellas: 'botellas-de-empalme',
  'accesorios-de-fusion-2': 'accesorios-de-fusion',
}

/** Traduce una ruta del sitio WordPress a la del sitio nuevo (sin el país). */
function rutaNueva(ruta: string): string {
  const partes = ruta.split('/').filter(Boolean)
  const [primero, segundo] = partes
  if (primero === 'producto' && segundo) return `/producto/${segundo}`
  if ((primero === 'categoria' || primero === 'categoria-producto') && segundo) {
    if (segundo === 'nuevo') return '/productos'
    return `/productos/${CATEGORIAS_ANTERIORES[segundo] ?? segundo}`
  }
  if (primero === 'distribuidores') return '/distribuidores'
  if (primero === 'productos' || primero === 'tienda' || primero === 'shop' || primero === 'marca') return '/productos'
  return ''
}

function paisDelVisitante(req: NextRequest): CodigoPais {
  const elegido = req.cookies.get(COOKIE_PAIS)?.value
  if (esCodigoPais(elegido)) return elegido
  // Vercel informa el país del visitante (código ISO). Cloudflare usa otra cabecera.
  const geo = (req.headers.get('x-vercel-ip-country') || req.headers.get('cf-ipcountry') || '').toLowerCase()
  return esCodigoPais(geo) ? geo : PAIS_POR_DEFECTO
}

export function proxy(req: NextRequest) {
  const host = (req.headers.get('host') || '').split(':')[0].toLowerCase()
  const { pathname, search } = req.nextUrl

  const paisSubdominio = SUBDOMINIOS_ANTERIORES[host]
  if (paisSubdominio) {
    const destino = new URL(`/${paisSubdominio}${rutaNueva(pathname)}`, URL_SITIO)
    return NextResponse.redirect(destino, 301)
  }

  if (pathname === '/') {
    const url = new URL(`/${paisDelVisitante(req)}${search}`, req.url)
    const res = NextResponse.redirect(url, 307)
    res.headers.set('Vary', 'Cookie, X-Vercel-IP-Country')
    return res
  }

  const primero = pathname.split('/')[1]
  if (esCodigoPais(primero) && pathname.endsWith('/')) {
    // Se arma con URL y no con req.nextUrl, que conserva la barra final.
    return NextResponse.redirect(new URL(pathname.replace(/\/+$/, '') + search, req.url), 301)
  }
  if (!esCodigoPais(primero)) {
    // El sitio viejo sin país es el de Argentina.
    return NextResponse.redirect(new URL(`/ar${rutaNueva(pathname)}${search}`, req.url), 301)
  }

  return NextResponse.next()
}

export const config = {
  // Todo menos el panel, la API, los archivos internos de Next y los archivos con extensión.
  matcher: ['/((?!admin|api|_next|sitemap.xml|robots.txt|.*\\..*).*)'],
}
