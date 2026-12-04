'use client'

import { Tabs } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Pestañas accesibles (Radix, patrón shadcn/ui): se recorren con las flechas del teclado. */
export const Pestanas = Tabs.Root

export function ListaPestanas({ className, ...props }: ComponentProps<typeof Tabs.List>) {
  return (
    <Tabs.List
      className={cn('sin-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-zinc-100 p-1', className)}
      {...props}
    />
  )
}

export function Pestana({ className, ...props }: ComponentProps<typeof Tabs.Trigger>) {
  return (
    <Tabs.Trigger
      className={cn(
        'inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap text-zinc-600 transition-all hover:text-grafito data-[state=active]:bg-white data-[state=active]:text-grafito data-[state=active]:shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

export function ContenidoPestana({ className, ...props }: ComponentProps<typeof Tabs.Content>) {
  return <Tabs.Content className={cn('mt-6 outline-none data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-1', className)} {...props} />
}
