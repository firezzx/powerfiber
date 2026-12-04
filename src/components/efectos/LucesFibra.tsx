import type { CSSProperties } from 'react'

/** Líneas que cruzan el fondo con pulsos de luz, como señales viajando por fibra óptica. Solo SVG y CSS. */
export function LucesFibra({ className }: { className?: string }) {
  const lineas = [
    'M-50 420 C 250 420, 350 160, 650 160 S 1050 300, 1500 120',
    'M-50 520 C 300 520, 420 300, 760 300 S 1150 420, 1500 260',
    'M-50 300 C 200 300, 380 60, 700 80 S 1100 40, 1500 -20',
    'M-50 640 C 380 640, 520 420, 880 440 S 1250 560, 1500 420',
  ]
  return (
    <svg aria-hidden className={className} viewBox="0 0 1440 700" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pulso" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0fbbff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#5fc5ec" />
          <stop offset="1" stopColor="#0098da" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lineas.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="rgb(255 255 255 / 0.06)" strokeWidth="1.5" />
          <path
            d={d}
            stroke="url(#pulso)"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="140 860"
            className="[animation:pulso-fibra_var(--d)_linear_infinite] [animation-delay:var(--r)]"
            style={{ '--d': `${6 + i * 1.7}s`, '--r': `-${i * 2.3}s` } as CSSProperties}
          />
        </g>
      ))}
    </svg>
  )
}
