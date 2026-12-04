'use client'

import { toast } from 'sonner'
import { Icono } from '@/components/Icono'

/** Copia el código del modelo con un clic, para pegarlo en un pedido o un mensaje. */
export function CopiarModelo({ modelo }: { modelo: string }) {
  async function copiar() {
    try {
      await navigator.clipboard.writeText(modelo)
      toast.success(`Modelo ${modelo} copiado`)
    } catch {
      toast.error('No se pudo copiar')
    }
  }
  return (
    <button
      type="button"
      onClick={copiar}
      className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 py-1 pr-2 pl-3 font-mono text-sm text-grafito transition hover:border-marca-300 hover:bg-marca-50"
      aria-label={`Copiar el modelo ${modelo}`}
    >
      {modelo}
      <span className="flex size-6 items-center justify-center rounded-full bg-white text-zinc-400 shadow-sm group-hover:text-marca-600">
        <Icono nombre="copiar" tamano={13} />
      </span>
    </button>
  )
}
