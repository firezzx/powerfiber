/** Videos del canal de YouTube de POWERFIBER, ordenados por tema. Las miniaturas están en /public/img/capacitacion. */

export const TEMAS = {
  'cajas-nap': 'Cajas NAP',
  racks: 'Racks',
  conectores: 'Conectores',
  fibra: 'Fibra óptica',
  herramientas: 'Herramientas',
} as const
export type Tema = keyof typeof TEMAS

export type Video = {
  id: string
  titulo: string
  tema: Tema
  /** Categorías del catálogo a las que aplica: se muestra en las fichas de esos productos. */
  categorias: string[]
  destacado?: boolean
}

export const CANAL_YOUTUBE = 'https://www.youtube.com/@POWERFIBER'

export const VIDEOS: Video[] = [
  { id: '7gFzOxQx7Y4', titulo: 'Webinar: configuraciones para cajas NAP preconectorizadas', tema: 'cajas-nap', categorias: ['cajas-nap', 'splitters'], destacado: true },
  { id: 'HsGW-WpJqGY', titulo: '¿Cómo cortar correctamente la fibra óptica? Cleaver', tema: 'herramientas', categorias: ['herramientas', 'accesorios-de-fusion'], destacado: true },
  { id: 'yzgNzk2mUrw', titulo: '¿Splitters balanceados o desbalanceados?', tema: 'fibra', categorias: ['splitters', 'cajas-nap'], destacado: true },
  { id: 'jVtE_dIIEbs', titulo: 'Conocé las cajas NAP preconectorizadas', tema: 'cajas-nap', categorias: ['cajas-nap'], destacado: true },
  { id: 'kg20JJMl4oA', titulo: '¿Qué significan los colores de la fibra óptica?', tema: 'fibra', categorias: ['adss', 'drop', 'blindado'], destacado: true },
  { id: 'DA4vi1gBa-w', titulo: 'Guía de ensamblaje de rack', tema: 'racks', categorias: ['racks', 'accesorios-de-racks'], destacado: true },
  { id: 'S5UQWBYLoJg', titulo: 'Cajas NAP: Easy Connect, preconectorizadas y estándar', tema: 'cajas-nap', categorias: ['cajas-nap'] },
  { id: 'Ti2lHQZxCBc', titulo: '¿Cómo utilizar una caja NAP Easy Connect?', tema: 'cajas-nap', categorias: ['cajas-nap', 'patchcords'] },
  { id: '5ofsMBuh3vI', titulo: 'Ingreso de fibra óptica en caja NAP', tema: 'cajas-nap', categorias: ['cajas-nap', 'drop'] },
  { id: 'VbLpjPy-SbA', titulo: 'Guía de armado: rack mural', tema: 'racks', categorias: ['racks', 'accesorios-de-racks'] },
  { id: 'GP6aIahuPYQ', titulo: 'Te presentamos el rack exterior 6U', tema: 'racks', categorias: ['racks'] },
  { id: 'hYXPhN7JiEM', titulo: '¿Ya conocés nuestros racks?', tema: 'racks', categorias: ['racks', 'accesorios-de-racks'] },
  { id: 'HZ_kNGPDBT8', titulo: '¿Qué tipo de conector trae mi equipo?', tema: 'conectores', categorias: ['conectores', 'adaptadores', 'patchcords'] },
  { id: 'BsyyI9scJm4', titulo: '¿Cómo armar un conector clip?', tema: 'conectores', categorias: ['conectores'] },
  { id: 'IcVxios9IMk', titulo: 'Guía de armado: conector mecánico', tema: 'conectores', categorias: ['conectores'] },
  { id: 'dFN8q-Xd9-8', titulo: '¿Cómo está construido un pigtail Easy Connect redondo?', tema: 'conectores', categorias: ['patchcords', 'conectores'] },
  { id: 'HxzAGVksboA', titulo: 'Diferencias entre fibra monomodo y multimodo', tema: 'fibra', categorias: ['patchcords', 'adss', 'drop'] },
  { id: '8pOC7Bcs2Gc', titulo: 'Conocé el drop oval', tema: 'fibra', categorias: ['drop'] },
  { id: '9GmQ98Afr0A', titulo: '¿Se puede medir la potencia óptica sin interrumpir el servicio?', tema: 'fibra', categorias: ['herramientas', 'splitters'] },
  { id: '5yA9unjKuo0', titulo: '¿Para qué sirve un media converter?', tema: 'fibra', categorias: ['media-converter'] },
  { id: '82vcCm4S84U', titulo: 'Cleaver del FIBER-KIT-1', tema: 'herramientas', categorias: ['herramientas'] },
  { id: '3HeP_s2LqFU', titulo: 'Pinza de fibra óptica del FIBER-KIT-1', tema: 'herramientas', categorias: ['herramientas'] },
  { id: '_MhvA4aT6V8', titulo: 'Peladora de drop del FIBER-KIT-1', tema: 'herramientas', categorias: ['herramientas', 'drop'] },
]

export const miniatura = (id: string) => `/img/capacitacion/${id}.webp`
export const videosDeCategorias = (slugs: string[]) => VIDEOS.filter((v) => v.categorias.some((c) => slugs.includes(c)))
