'use client'

import { motion } from 'motion/react'
import { Tabs } from 'radix-ui'
import { createContext, useContext, useId, useState, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const Contexto = createContext<{ valor?: string; id: string }>({ id: '' })

/** Pestañas accesibles (Radix, patrón shadcn/ui): se recorren con las flechas del teclado y el indicador se desliza. */
export function Pestanas({ defaultValue, value, onValueChange, ...props }: ComponentProps<typeof Tabs.Root>) {
  const [interno, setInterno] = useState(defaultValue)
  const valor = value ?? interno
  const id = useId()
  return (
    <Contexto.Provider value={{ valor, id }}>
      <Tabs.Root
        value={valor}
        onValueChange={(v) => {
          setInterno(v)
          onValueChange?.(v)
        }}
        {...props}
      />
    </Contexto.Provider>
  )
}

export function ListaPestanas({ className, ...props }: ComponentProps<typeof Tabs.List>) {
  return (
    <Tabs.List
      className={cn('sin-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-zinc-100 p-1', className)}
      {...props}
    />
  )
}

export function Pestana({ className, children, value, ...props }: ComponentProps<typeof Tabs.Trigger>) {
  const { valor, id } = useContext(Contexto)
  return (
    <Tabs.Trigger
      value={value}
      className={cn(
        'relative isolate inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap text-zinc-500 transition-colors hover:text-grafito data-[state=active]:text-grafito',
        className,
      )}
      {...props}
    >
      {valor === value && (
        <motion.span
          layoutId={`pestana-${id}`}
          className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
          transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
        />
      )}
      {children}
    </Tabs.Trigger>
  )
}

export function ContenidoPestana({ className, ...props }: ComponentProps<typeof Tabs.Content>) {
  return <Tabs.Content className={cn('mt-6 outline-none data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-2', className)} {...props} />
}
