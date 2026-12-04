import Link from 'next/link'

export default function NoEncontrado() {
  return (
    <section className="contenedor seccion vacio-pagina">
      <h1>No encontramos esta página</h1>
      <p>Puede que el link esté mal escrito o que la página ya no exista.</p>
      <Link href="/" className="boton">Ir al inicio</Link>
    </section>
  )
}
