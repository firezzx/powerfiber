import type { CodigoPais } from './paises'

/** Textos que cambian según el país: voseo en Argentina, tuteo en Perú y Ecuador. */
const VOSEO = {
  unite: 'Unite a la familia POWER',
  verCatalogo: 'Ver catálogo',
  descubri: 'Descubrí lo nuevo',
  encontraDistribuidor: 'Encontrá tu distribuidor',
  pediCotizacion: 'Pedí tu cotización',
  escribinos: 'Escribinos',
  busca: 'Buscá por nombre o modelo',
  consulta: 'Consultá por este producto',
  cambiaPais: 'Si estás en otro país, elegilo arriba.',
}

const TUTEO: typeof VOSEO = {
  unite: 'Únete a la familia POWER',
  verCatalogo: 'Ver catálogo',
  descubri: 'Descubre lo nuevo',
  encontraDistribuidor: 'Encuentra tu distribuidor',
  pediCotizacion: 'Pide tu cotización',
  escribinos: 'Escríbenos',
  busca: 'Busca por nombre o modelo',
  consulta: 'Consulta por este producto',
  cambiaPais: 'Si estás en otro país, elígelo arriba.',
}

export const textos = (pais: CodigoPais) => (pais === 'ar' ? VOSEO : TUTEO)
