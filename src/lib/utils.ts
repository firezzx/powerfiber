import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Une clases de Tailwind resolviendo conflictos. La usan los componentes y los íconos animados. */
export function cn(...clases: ClassValue[]) {
  return twMerge(clsx(clases))
}
