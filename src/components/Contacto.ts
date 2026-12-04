import type { Pais } from '@/payload-types'

export const linkWhatsApp = (pais: Pais | null, mensaje?: string) =>
  pais?.whatsapp
    ? `https://wa.me/${pais.whatsapp.replace(/\D/g, '')}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`
    : undefined

export const linkTelefono = (tel?: string | null) => (tel ? `tel:${tel.replace(/[^\d+]/g, '')}` : undefined)
