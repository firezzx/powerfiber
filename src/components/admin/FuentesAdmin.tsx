'use client'

import { Geist, Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'

const texto = Geist({ subsets: ['latin'], display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], display: 'swap' })
const power = localFont({ src: '../../app/(frontend)/fuentes/beyonders.ttf', display: 'swap' })

/** Carga en el panel las mismas tipografías del sitio (Geist y Beyonders para POWER). */
export function FuentesAdmin({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{`:root{--fuente-admin:${texto.style.fontFamily};--fuente-admin-mono:${mono.style.fontFamily};--fuente-admin-power:${power.style.fontFamily}}`}</style>
      {children}
    </>
  )
}
