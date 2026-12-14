'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import type { MarcaMenu } from '@/lib/catalogo'
import { ICONO_MARCA } from '@/lib/marcas'
import type { CodigoPais } from '@/lib/paises'
import { Icono } from './Icono'
import { SelectorPais } from './SelectorPais'

const aparecer = (i: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay: 0.06 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
})

/** Menú del celular: ocupa toda la pantalla y sus partes entran en cascada. */
export function MenuMovil({
  pais,
  marcas,
  whatsapp,
  telefono,
  oscuro = false,
}: {
  oscuro?: boolean
  pais: CodigoPais
  marcas: MarcaMenu[]
  whatsapp?: string
  telefono?: { texto: string; link: string }
}) {
  const [abierto, setAbierto] = useState(false)
  const [marcaAbierta, setMarcaAbierta] = useState<number | null>(marcas[0]?.id ?? null)
  const cerrar = () => setAbierto(false)
  const total = marcas.reduce((s, m) => s + m.cantidad, 0)

  return (
    <Dialog.Root open={abierto} onOpenChange={setAbierto}>
      <Dialog.Trigger
        aria-label="Abrir menú"
        className={`inline-flex size-10 items-center justify-center rounded-xl transition lg:hidden ${oscuro ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-grafito text-white hover:bg-grafito-950'}`}
      >
        <Icono nombre="menu" tamano={20} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0">
          <Dialog.Title className="sr-only">Menú</Dialog.Title>
          <Dialog.Description className="sr-only">Navegación del sitio</Dialog.Description>
          <div
            aria-hidden
            className="fondo-grilla pointer-events-none absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
          <div className="relative flex h-[76px] shrink-0 items-center justify-between px-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/marcas/powerfiber-texto.webp"
              alt="POWERFIBER"
              width={594}
              height={72}
              className="h-5 w-auto"
            />
            <Dialog.Close
              aria-label="Cerrar menú"
              className="inline-flex size-10 items-center justify-center rounded-full bg-zinc-100 text-grafito transition hover:bg-zinc-200"
            >
              <Icono nombre="no" tamano={20} />
            </Dialog.Close>
          </div>

          <nav className="relative flex flex-1 flex-col px-6 pb-8" aria-label="Menú del celular">
            {[
              { href: `/${pais}/productos`, texto: 'Productos', extra: String(total) },
              { href: `/${pais}/distribuidores`, texto: 'Distribuidores' },
              { href: `/${pais}/capacitacion`, texto: 'Capacitación' },
              { href: '/catalogo-powerfiber.pdf', texto: 'Catálogo PDF', externo: true },
            ].map((l, i) => (
              <motion.div key={l.href} {...aparecer(i)}>
                <Link
                  href={l.href}
                  onClick={cerrar}
                  target={l.externo ? '_blank' : undefined}
                  className="group flex items-center justify-between border-b border-zinc-100 py-4 font-display text-[2rem] leading-tight font-semibold tracking-tight"
                >
                  <span className="flex items-baseline gap-3">
                    {l.texto}
                    {l.extra && (
                      <span className="font-mono text-sm font-normal text-marca-500">
                        {l.extra}
                      </span>
                    )}
                  </span>
                  <Icono
                    nombre={l.externo ? 'externo' : 'flecha'}
                    tamano={22}
                    className="text-zinc-300 transition group-active:translate-x-1 group-active:text-marca-500"
                  />
                </Link>
              </motion.div>
            ))}

            <motion.div {...aparecer(3)} className="mt-6 space-y-2">
              {marcas.map((m) => (
                <div key={m.id} className="overflow-hidden rounded-2xl border border-zinc-200">
                  <button
                    type="button"
                    onClick={() => setMarcaAbierta(marcaAbierta === m.id ? null : m.id)}
                    aria-expanded={marcaAbierta === m.id}
                    className="flex w-full items-center gap-3 p-4 text-left"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-marca-50 text-marca-600">
                      <Icono nombre={ICONO_MARCA[m.nombre] ?? 'cajas'} tamano={18} />
                    </span>
                    <span className="flex-1 font-power text-[10px] tracking-[0.05em]">
                      {m.nombre}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{m.cantidad}</span>
                    <Icono
                      nombre="desplegar"
                      tamano={16}
                      className={`text-zinc-400 transition-transform ${marcaAbierta === m.id ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: marcaAbierta === m.id ? 'auto' : 0,
                      opacity: marcaAbierta === m.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-2 px-4 pb-4">
                      {m.categorias.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/${pais}/productos/${c.slug}`}
                          onClick={cerrar}
                          className="flex items-center justify-between gap-2 rounded-xl bg-zinc-50 px-3 py-2.5 text-sm transition active:bg-marca-50"
                        >
                          <span className="truncate">{c.nombre}</span>
                          <span className="font-mono text-[11px] text-zinc-400">{c.cantidad}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>

            <motion.div {...aparecer(4)} className="mt-auto space-y-3 pt-8">
              <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-3 pl-4">
                <span className="text-sm text-zinc-500">País</span>
                <SelectorPais actual={pais} />
              </div>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-whatsapp font-medium text-white"
                >
                  <Icono nombre="whatsapp" /> Escribir por WhatsApp
                </a>
              )}
              {telefono && (
                <a
                  href={telefono.link}
                  className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-grafito font-medium text-white"
                >
                  <Icono nombre="telefono" /> {telefono.texto}
                </a>
              )}
            </motion.div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
