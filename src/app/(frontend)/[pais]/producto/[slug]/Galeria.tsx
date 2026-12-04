'use client'

import { useState } from 'react'

type Imagen = { src: string; srcSet: string; miniatura: string; alt: string }

export function Galeria({ imagenes, nombre }: { imagenes: Imagen[]; nombre: string }) {
  const [actual, setActual] = useState(0)
  const img = imagenes[actual]
  return (
    <div className="galeria">
      <div className="galeria__principal">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img.src} srcSet={img.srcSet} sizes="(min-width: 900px) 560px, 100vw" alt={img.alt || nombre} width={600} height={600} />
        ) : (
          <span className="tarjeta__sin-imagen">Sin imagen</span>
        )}
      </div>
      {imagenes.length > 1 && (
        <div className="galeria__miniaturas">
          {imagenes.map((m, i) => (
            <button
              key={m.src}
              type="button"
              className={`galeria__miniatura ${i === actual ? 'galeria__miniatura--activa' : ''}`}
              onClick={() => setActual(i)}
              aria-label={`Ver imagen ${i + 1} de ${imagenes.length}`}
              aria-pressed={i === actual}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.miniatura} alt="" width={72} height={72} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
