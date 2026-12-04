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
  bajadaHero: 'Fibra óptica, cableado estructurado y cámaras HD para ISPs e instaladores. Calidad de fábrica, stock real y un equipo técnico que te acompaña.',
  ctaTexto: 'Contanos qué estás armando y te ayudamos a elegir cada componente, o encontrá el distribuidor más cercano.',
  mira: 'Mirá',
  conoce: 'Conocé',
  explora: 'Explorá por categoría',
  aprende: 'Aprendé con POWER',
  verVideos: 'Mirá todos los videos',
  sumate: 'Sumate como distribuidor',
  tenes: '¿Tenés dudas?',
  hablemos: 'Hablá con nuestro equipo',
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
  bajadaHero: 'Fibra óptica, cableado estructurado y cámaras HD para ISPs e instaladores. Calidad de fábrica, stock real y un equipo técnico que te acompaña.',
  ctaTexto: 'Cuéntanos qué estás armando y te ayudamos a elegir cada componente, o encuentra el distribuidor más cercano.',
  mira: 'Mira',
  conoce: 'Conoce',
  explora: 'Explora por categoría',
  aprende: 'Aprende con POWER',
  verVideos: 'Mira todos los videos',
  sumate: 'Súmate como distribuidor',
  tenes: '¿Tienes dudas?',
  hablemos: 'Habla con nuestro equipo',
}

export const textos = (pais: CodigoPais) => (pais === 'ar' ? VOSEO : TUTEO)
