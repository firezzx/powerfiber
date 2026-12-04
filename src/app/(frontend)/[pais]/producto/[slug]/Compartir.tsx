'use client'

import { toast } from 'sonner'
import { Icono } from '@/components/Icono'

/** Comparte la ficha con el menú del sistema; si no hay, copia el link. */
export function Compartir({ titulo }: { titulo: string }) {
  async function compartir() {
    const url = window.location.href
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, url })
        return
      } catch (e) {
        if ((e as Error).name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Link copiado', { description: 'El link de esta ficha quedó en el portapapeles.' })
    } catch {
      toast.error('No se pudo copiar el link')
    }
  }
  return (
    <button
      type="button"
      onClick={compartir}
      className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-600 transition hover:border-marca-300 hover:text-marca-600"
      data-anima-icono
    >
      <Icono nombre="externo" tamano={15} /> Compartir
    </button>
  )
}
