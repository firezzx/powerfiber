export const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export const textoBusqueda = (partes: (string | undefined | null)[]) => normalizar(partes.filter(Boolean).join(' '))
