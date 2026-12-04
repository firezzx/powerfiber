'use client'

import type { ComponentProps } from 'react'
import { Drawer } from 'vaul'
import { cn } from '@/lib/utils'

/** Panel que sube desde abajo (Vaul), como en las apps: se cierra deslizando hacia abajo. */
export const Panel = Drawer.Root
export const AbrirPanel = Drawer.Trigger
export const CerrarPanel = Drawer.Close

export function ContenidoPanel({
  className,
  children,
  titulo,
  descripcion,
  ...props
}: ComponentProps<typeof Drawer.Content> & { titulo: string; descripcion?: string }) {
  return (
    <Drawer.Portal>
      <Drawer.Overlay className="fixed inset-0 z-50 bg-grafito-950/50 backdrop-blur-sm" />
      <Drawer.Content
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 mt-24 flex max-h-[88dvh] flex-col rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] outline-none',
          className,
        )}
        {...props}
      >
        <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-zinc-300" aria-hidden />
        <div className="px-5 pt-4 pb-2">
          <Drawer.Title className="font-display text-lg font-semibold">{titulo}</Drawer.Title>
          {descripcion ? (
            <Drawer.Description className="text-sm text-zinc-500">{descripcion}</Drawer.Description>
          ) : (
            <Drawer.Description className="sr-only">{titulo}</Drawer.Description>
          )}
        </div>
        <div className="overflow-y-auto px-5 pb-6">{children}</div>
      </Drawer.Content>
    </Drawer.Portal>
  )
}
