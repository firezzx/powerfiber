import Link from 'next/link'
import { Icono } from '@/components/Icono'
import { Boton } from '@/components/ui/boton'

export default function NoEncontrado() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="fondo-grilla absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="contenedor flex flex-col items-center py-28 text-center">
        <p className="texto-degrade font-display text-8xl font-semibold">404</p>
        <h1 className="mt-4 text-3xl font-semibold">No encontramos esta página</h1>
        <p className="mt-3 max-w-md text-zinc-500">Puede que el link esté mal escrito o que la página ya no exista.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Boton asChild>
            <Link href="/"><Icono nombre="volver" tamano={18} /> Ir al inicio</Link>
          </Boton>
          <Boton asChild variante="borde">
            <Link href="/ar/productos"><Icono nombre="grilla" tamano={18} /> Ver productos</Link>
          </Boton>
        </div>
      </div>
    </section>
  )
}
