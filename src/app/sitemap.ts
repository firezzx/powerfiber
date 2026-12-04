import type { MetadataRoute } from 'next'
import { obtenerCategorias, productosDePais } from '@/lib/datos'
import { CODIGOS_PAIS, PAISES } from '@/lib/paises'
import { URL_SITIO } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categorias = await obtenerCategorias()
  const entradas: MetadataRoute.Sitemap = []
  const alternativas = (ruta: string, paises = CODIGOS_PAIS) => ({
    languages: Object.fromEntries(paises.map((p) => [PAISES[p].locale, `${URL_SITIO}/${p}${ruta}`])),
  })
  for (const pais of CODIGOS_PAIS) {
    for (const ruta of ['', '/productos', '/distribuidores', '/capacitacion', ...categorias.map((c) => `/productos/${c.slug}`)]) {
      entradas.push({ url: `${URL_SITIO}/${pais}${ruta}`, alternates: alternativas(ruta) })
    }
    // Solo los productos que se venden en ese país.
    for (const p of await productosDePais(pais)) {
      const disponibles = CODIGOS_PAIS.filter((c) => p.paises?.[c]?.disponible)
      entradas.push({
        url: `${URL_SITIO}/${pais}/producto/${p.slug}`,
        lastModified: p.updatedAt,
        alternates: alternativas(`/producto/${p.slug}`, disponibles),
      })
    }
  }
  return entradas
}
