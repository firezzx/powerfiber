'use client'

import { DropdownMenu } from 'radix-ui'
import { usePathname, useRouter } from 'next/navigation'
import { COOKIE_PAIS, CODIGOS_PAIS, PAISES, type CodigoPais } from '@/lib/paises'
import { cn } from '@/lib/utils'
import { Bandera } from './Bandera'
import { Icono } from './Icono'

/** Recuerda el país elegido para la próxima visita a la portada. */
function recordarPais(pais: CodigoPais) {
  document.cookie = `${COOKIE_PAIS}=${pais}; path=/; max-age=31536000; samesite=lax`
}

/** Cambia de país sin perder la página: /pe/producto/x → /ec/producto/x. */
export function SelectorPais({
  actual,
  oscuro = false,
  compacto = false,
  className,
}: {
  actual: CodigoPais
  oscuro?: boolean
  compacto?: boolean
  className?: string
}) {
  const router = useRouter()
  const pathname = usePathname()

  function cambiar(nuevo: CodigoPais) {
    if (nuevo === actual) return
    recordarPais(nuevo)
    const resto = pathname.replace(/^\/(ar|pe|ec)(?=\/|$)/, '')
    router.push(`/${nuevo}${resto}${window.location.search}`)
  }

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={`País: ${PAISES[actual].nombre}. Cambiar de país`}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full font-medium transition outline-none',
          compacto ? 'h-10 rounded-xl px-3 text-sm' : 'h-8 px-2.5 text-xs',
          oscuro ? 'text-white/80 hover:bg-white/10 hover:text-white data-[state=open]:bg-white/10' : 'text-grafito hover:bg-zinc-100 data-[state=open]:bg-zinc-100',
          className,
        )}
      >
        <Bandera pais={actual} className={compacto ? 'h-3.5' : 'h-3'} />
        {compacto ? <span className={cn('font-mono text-xs', oscuro ? 'text-white/60' : 'text-zinc-500')}>{PAISES[actual].iso}</span> : PAISES[actual].nombre}
        <Icono nombre="desplegar" tamano={14} className="opacity-60" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-52 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
        >
          <DropdownMenu.Label className="px-2.5 pt-1.5 pb-2 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
            Elegí tu país
          </DropdownMenu.Label>
          {CODIGOS_PAIS.map((c) => (
            <DropdownMenu.Item
              key={c}
              onSelect={() => cambiar(c)}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm outline-none data-[highlighted]:bg-marca-50 data-[highlighted]:text-marca-800"
            >
              <Bandera pais={c} className="h-4" />
              <span className="flex-1">{PAISES[c].nombre}</span>
              {c === actual && <Icono nombre="si" tamano={16} className="text-marca-500" />}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
