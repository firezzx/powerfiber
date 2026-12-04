# PowerFiber

Sitio web unificado de PowerFiber. Reemplaza los tres sitios actuales por país:

- Argentina: https://www.power-fiber.net/
- Perú: https://pe.power-fiber.net/
- Ecuador: https://ec.power-fiber.net/

El objetivo es tener **un solo sitio** con una mejor experiencia de usuario, en el que quede claro que cada país tiene su propio catálogo, sus datasheets y sus datos de contacto.

## Estado

Propuesta técnica aprobada (Next.js + Payload CMS, en Vercel y Supabase). Próximo paso: prototipo.

## Documentación

| Documento | Contenido |
|---|---|
| [`docs/01-analisis-sitios-actuales.md`](docs/01-analisis-sitios-actuales.md) | Relevamiento de los tres sitios actuales, problemas detectados y decisiones pendientes. |
| [`docs/02-propuesta-tecnica.md`](docs/02-propuesta-tecnica.md) | Tecnología elegida, manejo de países en un solo dominio, modelo de contenido, migración y costos. |
| [`docs/datos/inventario-productos.csv`](docs/datos/inventario-productos.csv) | Los 199 modelos del catálogo, con su disponibilidad por país y el estado de cada datasheet. |
