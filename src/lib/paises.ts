/** Países en los que opera PowerFiber. Es la única lista: el resto del sitio la lee de acá. */
export const PAISES = {
  ar: { codigo: 'ar', iso: 'AR', nombre: 'Argentina', locale: 'es-AR', bandera: '🇦🇷' },
  pe: { codigo: 'pe', iso: 'PE', nombre: 'Perú', locale: 'es-PE', bandera: '🇵🇪' },
  ec: { codigo: 'ec', iso: 'EC', nombre: 'Ecuador', locale: 'es-EC', bandera: '🇪🇨' },
} as const

export type CodigoPais = keyof typeof PAISES

export const CODIGOS_PAIS = Object.keys(PAISES) as CodigoPais[]

/** País al que se envía a los visitantes de países donde no operamos. Pendiente de decisión del negocio. */
export const PAIS_POR_DEFECTO: CodigoPais =
  (process.env.PAIS_POR_DEFECTO as CodigoPais) in PAISES
    ? (process.env.PAIS_POR_DEFECTO as CodigoPais)
    : 'ar'

export const COOKIE_PAIS = 'pf_pais'

export function esCodigoPais(valor: string | undefined | null): valor is CodigoPais {
  return !!valor && valor in PAISES
}

export const opcionesPais = CODIGOS_PAIS.map((c) => ({ label: PAISES[c].nombre, value: c }))
