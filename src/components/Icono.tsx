'use client'

import { MotionConfig } from 'motion/react'
import { useEffect, useRef, type ComponentType, type RefAttributes } from 'react'
import { ArrowRightIcon } from './iconos/arrow-right'
import { BadgeAlertIcon } from './iconos/badge-alert'
import { CheckIcon } from './iconos/check'
import { ChevronDownIcon } from './iconos/chevron-down'
import { DownloadIcon } from './iconos/download'
import { EarthIcon } from './iconos/earth'
import { GraduationCapIcon } from './iconos/graduation-cap'
import { MailCheckIcon } from './iconos/mail-check'
import { MapPinIcon } from './iconos/map-pin'
import { MessageCircleMoreIcon } from './iconos/message-circle-more'
import { PhoneIcon } from './iconos/phone'
import { PhoneCallIcon } from './iconos/phone-call'
import { SearchIcon } from './iconos/search'
import { ShieldCheckIcon } from './iconos/shield-check'
import { SparklesIcon } from './iconos/sparkles'
import { TruckIcon } from './iconos/truck'
import { XIcon } from './iconos/x'

type Control = { startAnimation: () => void; stopAnimation: () => void }
type ComponenteIcono = ComponentType<{ size?: number; className?: string } & RefAttributes<Control>>

/** Todos los íconos del sitio. Son íconos animados de Lucide (ver iconos/LEEME.md). */
const ICONOS = {
  telefono: PhoneIcon,
  soporte: PhoneCallIcon,
  email: MailCheckIcon,
  whatsapp: MessageCircleMoreIcon,
  descarga: DownloadIcon,
  buscar: SearchIcon,
  ubicacion: MapPinIcon,
  web: EarthIcon,
  flecha: ArrowRightIcon,
  aviso: BadgeAlertIcon,
  capacitacion: GraduationCapIcon,
  logistica: TruckIcon,
  garantia: ShieldCheckIcon,
  desplegar: ChevronDownIcon,
  si: CheckIcon,
  no: XIcon,
  nuevo: SparklesIcon,
}

export type NombreIcono = keyof typeof ICONOS

/** Elementos que, al pasar el mouse o hacer foco, animan el ícono que tienen adentro. */
const DISPARADORES = 'a, button, label, summary, [data-anima-icono]'

type Props = {
  nombre: NombreIcono
  /** Tamaño en píxeles. */
  tamano?: number
  className?: string
  /** Además de con el mouse, se anima una vez cuando aparece en pantalla. */
  alAparecer?: boolean
}

/**
 * Ícono animado. Se anima al pasar el mouse (o hacer foco con el teclado) sobre el link, botón o tarjeta que lo
 * contiene, no solo sobre el ícono. Respeta la preferencia del sistema de reducir movimiento.
 */
export function Icono({ nombre, tamano = 20, className, alAparecer }: Props) {
  const Componente = ICONOS[nombre] as ComponenteIcono
  const control = useRef<Control>(null)
  const caja = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = caja.current
    if (!el) return
    const disparador = (el.parentElement?.closest(DISPARADORES) as HTMLElement | null) ?? el
    const iniciar = () => control.current?.startAnimation()
    const detener = () => control.current?.stopAnimation()
    disparador.addEventListener('mouseenter', iniciar)
    disparador.addEventListener('mouseleave', detener)
    disparador.addEventListener('focusin', iniciar)
    disparador.addEventListener('focusout', detener)

    let observador: IntersectionObserver | undefined
    if (alAparecer) {
      observador = new IntersectionObserver(
        ([entrada]) => {
          if (entrada.isIntersecting) {
            iniciar()
            observador?.disconnect()
          }
        },
        { threshold: 0.6 },
      )
      observador.observe(el)
    }

    return () => {
      disparador.removeEventListener('mouseenter', iniciar)
      disparador.removeEventListener('mouseleave', detener)
      disparador.removeEventListener('focusin', iniciar)
      disparador.removeEventListener('focusout', detener)
      observador?.disconnect()
    }
  }, [alAparecer])

  return (
    <span ref={caja} className={`icono ${className ?? ''}`} aria-hidden="true">
      <MotionConfig reducedMotion="user">
        <Componente ref={control} size={tamano} />
      </MotionConfig>
    </span>
  )
}
