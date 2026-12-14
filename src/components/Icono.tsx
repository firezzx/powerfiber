'use client'

import { MotionConfig } from 'motion/react'
import { cn } from '@/lib/utils'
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
import { MenuIcon } from './iconos/menu'
import { ChevronRightIcon } from './iconos/chevron-right'
import { ChevronLeftIcon } from './iconos/chevron-left'
import { CopyIcon } from './iconos/copy'
import { LayersIcon } from './iconos/layers'
import { SlidersHorizontalIcon } from './iconos/sliders-horizontal'
import { UsersIcon } from './iconos/users'
import { BoxesIcon } from './iconos/boxes'
import { ArrowUpRightIcon } from './iconos/arrow-up-right'
import { ArrowLeftIcon } from './iconos/arrow-left'
import { Maximize2Icon } from './iconos/maximize-2'
import { FileTextIcon } from './iconos/file-text'
import { CctvIcon } from './iconos/cctv'
import { ClockIcon } from './iconos/clock'
import { LayoutGridIcon } from './iconos/layout-grid'
import { TrendingUpIcon } from './iconos/trending-up'
import { CircleCheckIcon } from './iconos/circle-check'
import { RouterIcon } from './iconos/router'
import { WaypointsIcon } from './iconos/waypoints'
import { PlayIcon } from './iconos/play'
import { YoutubeIcon } from './iconos/youtube'
import { InstagramIcon } from './iconos/instagram'
import { FacebookIcon } from './iconos/facebook'
import { CircleHelpIcon } from './iconos/circle-help'
import { PlusIcon } from './iconos/plus'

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
  menu: MenuIcon,
  derecha: ChevronRightIcon,
  izquierda: ChevronLeftIcon,
  copiar: CopyIcon,
  capas: LayersIcon,
  filtros: SlidersHorizontalIcon,
  usuarios: UsersIcon,
  cajas: BoxesIcon,
  externo: ArrowUpRightIcon,
  volver: ArrowLeftIcon,
  ampliar: Maximize2Icon,
  documento: FileTextIcon,
  camara: CctvIcon,
  reloj: ClockIcon,
  grilla: LayoutGridIcon,
  tendencia: TrendingUpIcon,
  listo: CircleCheckIcon,
  router: RouterIcon,
  fibra: WaypointsIcon,
  reproducir: PlayIcon,
  youtube: YoutubeIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  pregunta: CircleHelpIcon,
  mas: PlusIcon,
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
    // Solo con un mouse de verdad: en el celular un toque avisa "mouse encima" pero nunca "mouse afuera", y el ícono
    // quedaba trabado a mitad de la animación (por ejemplo, el menú seguía mostrando la X después de cerrarse).
    const entrar = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') iniciar()
    }
    const salir = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') detener()
    }
    // Con el foco, solo al navegar con teclado: al cerrar un menú el foco vuelve al botón y no debe animarlo.
    const enfocar = () => {
      if (disparador.matches(':focus-visible') || disparador.querySelector(':focus-visible')) iniciar()
    }
    disparador.addEventListener('pointerenter', entrar)
    disparador.addEventListener('pointerleave', salir)
    disparador.addEventListener('focusin', enfocar)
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
      disparador.removeEventListener('pointerenter', entrar)
      disparador.removeEventListener('pointerleave', salir)
      disparador.removeEventListener('focusin', enfocar)
      disparador.removeEventListener('focusout', detener)
      observador?.disconnect()
    }
  }, [alAparecer])

  return (
    <span ref={caja} className={cn('inline-flex shrink-0 items-center justify-center [&>div]:flex', className)} aria-hidden="true">
      <MotionConfig reducedMotion="user">
        <Componente ref={control} size={tamano} />
      </MotionConfig>
    </span>
  )
}
