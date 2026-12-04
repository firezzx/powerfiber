# Propuesta técnica del sitio unificado

**Fecha:** 04/12/2026
**Estado:** aprobada. Prototipo funcionando en el repositorio (ver el README).
**Base:** [`01-analisis-sitios-actuales.md`](01-analisis-sitios-actuales.md)

---

## 1. Objetivos

1. Dejar WordPress y tener un sitio **mucho más rápido**.
2. **Un solo sitio y un solo dominio** para Argentina, Perú y Ecuador.
3. Que cada visitante vea **la información de su país**: catálogo, datasheets, teléfono, WhatsApp y distribuidores.
4. Un **panel de administración propio** para editar contenido básico, subir y editar imágenes, y crear o modificar productos sin depender del equipo técnico.

## 2. Tecnología elegida

| Pieza | Elección | Para qué |
|---|---|---|
| Framework | **Next.js** | Sitio público. Las páginas se sirven ya armadas desde la caché y con poco JavaScript. |
| Gestor de contenido | **Payload CMS** | Panel de administración en `/admin`. Es de código abierto y corre dentro de la misma aplicación Next.js. |
| Base de datos | **PostgreSQL en Supabase** | Productos, categorías, países, distribuidores, usuarios. |
| Archivos | **Supabase Storage** (compatible con S3) | Imágenes, datasheets y catálogo PDF, en un solo lugar. |
| Hosting | **Vercel** | Sirve el sitio desde puntos cercanos a cada país y detecta el país del visitante. |
| Email y DNS | **cPanel actual** | Sigue con el email @power-fiber.net. No se tocan los registros MX. |

### Por qué no el cPanel para el sitio

- Es hosting compartido pensado para PHP. Next.js necesita Node.js con 2 GB de RAM o más para armar el sitio, y en hosting compartido el proceso suele cortarse.
- cPanel ofrece MySQL; Payload trabaja con PostgreSQL, MongoDB o SQLite.
- El procesamiento de imágenes (WebP, recortes) consume CPU que el hosting compartido limita.
- Sirve el sitio desde un único servidor, sin red de distribución por país.

### Alternativas descartadas

- **Astro + Sanity:** muy buen rendimiento y buen manejo de imágenes, pero el contenido vive en un servicio externo y el costo crece con los usuarios. Para un sistema propio, Payload es mejor.
- **Keystatic o Decap CMS:** se quedan cortos para un catálogo grande con imágenes.
- **WordPress unificado:** mantiene el problema de peso, plugins y mantenimiento.

## 3. País dentro de un solo dominio

### URLs

```
power-fiber.net/                                → detecta el país y redirige
power-fiber.net/ar/                             → portada de Argentina
power-fiber.net/pe/                             → portada de Perú
power-fiber.net/ec/                             → portada de Ecuador
power-fiber.net/pe/producto/fiber-adss-100-12/  → ficha del producto para Perú
```

### Reglas

1. **Detección solo en la portada.** Al entrar a `/`, se toma el país del visitante (cabecera de geolocalización de Vercel) y se lo redirige a `/ar/`, `/pe/` o `/ec/`. Los visitantes de otros países van a un país por defecto (a definir). La elección se guarda en una cookie.
2. **Los links se respetan.** Quien abre `/ec/...` ve Ecuador aunque esté en Perú. Así los links se pueden compartir y Google indexa las tres versiones.
3. **Selector de país siempre visible.** Al cambiar de país se mantiene la página: `/pe/producto/x` → `/ec/producto/x`.
4. **Producto no disponible.** Si un producto no se vende en el país elegido, la página muestra "No disponible en Ecuador", los países donde sí está y productos parecidos. No da error 404.
5. **Datos por país.** Teléfono, WhatsApp, email, distribuidores, textos legales y tono (voseo para Argentina; tuteo o "usted" para Perú y Ecuador) se configuran por país.
6. **SEO.** Cada página declara sus versiones por país con `hreflang` (`es-AR`, `es-PE`, `es-EC` y `x-default`) y su URL canónica.
7. **Redirecciones 301.** Las URLs actuales de los tres sitios redirigen a la nueva dirección equivalente. La lista sale de [`datos/inventario-productos.csv`](datos/inventario-productos.csv).

## 4. Modelo de contenido

| Colección | Campos principales |
|---|---|
| **Productos** | Modelo (código único), nombre, slug, marca, categorías, descripción corta, descripción, especificaciones (lista de nombre / valor / unidad), imágenes, datasheet, disponibilidad por país, diferencias por país (nombre, especificaciones o datasheet propios, solo si hacen falta), destacado, nuevo. |
| **Marcas** | POWERFIBER, POWERLAN, POWERCAM, con logo. |
| **Categorías** | Nombre, slug, marca, orden. Sin duplicados (`CAJAS` / `CAJAS NAP`, `HERRAMIENTA` / `HERRAMIENTAS`). "Nuevo" pasa a ser una marca del producto, no una categoría. |
| **Países** | Código, nombre, teléfono, WhatsApp, email, dirección, textos legales, tono. |
| **Distribuidores** | Nombre, país, ciudad, dirección, teléfono, web, ubicación. |
| **Videos** | Título, link de YouTube, categoría. |
| **Archivos** | Imágenes (con recorte y punto de foco; el sistema genera WebP en varios tamaños), datasheets y PDFs. |
| **Portada** | Banner, productos destacados y bloques de servicios, por país. |
| **Usuarios** | Nombre, email, rol y países que puede editar. |

### Roles

| Rol | Puede |
|---|---|
| Administrador | Todo, incluidos usuarios. |
| Editor general | Productos, categorías, archivos y contenido de todos los países. |
| Editor de país | Distribuidores, contacto, portada y disponibilidad de productos de su país. |

### Flujo de edición

- Borradores: un producto se puede preparar sin publicarlo.
- Historial de versiones: se puede volver a una versión anterior.
- Al publicar, solo se regeneran las páginas afectadas y el cambio se ve en segundos.

## 5. Migración desde WordPress

1. Script que lee la API de WooCommerce de los tres sitios (`/wp-json/wc/store/v1/products`) y carga los 199 modelos en Payload, con imágenes, datasheets y países.
2. Las tablas HTML de especificaciones se convierten en datos estructurados.
3. Las diferencias entre países (61 modelos con especificaciones distintas, 7 con nombre distinto) quedan marcadas para revisión en el panel.
4. Los datasheets se descargan, se verifican y se suben al almacenamiento único. Los rotos quedan listados.
5. Se genera la tabla de redirecciones 301.

## 6. Transición

1. Sitio nuevo en Vercel con una dirección de prueba.
2. Migración de productos y revisión del contenido.
3. Aprobación.
4. `power-fiber.net` apunta a Vercel; `pe.` y `ec.` redirigen con 301. Los registros MX del email no se tocan.
5. Los WordPress actuales se apagan, con backup.

## 7. Costos estimados

| Servicio | Plan | Costo aproximado |
|---|---|---|
| Vercel | Pro (el plan gratis es solo para uso no comercial) | ~20 USD/mes por usuario |
| Supabase | Pro (el plan gratis pausa proyectos inactivos) | ~25 USD/mes |
| **Total** | | **~45 USD/mes** |

Los precios son aproximados y hay que confirmarlos al contratar. Para el prototipo alcanzan los planes gratuitos.

## 8. Qué se necesita del negocio

| Tema | Detalle |
|---|---|
| Cuentas | Vercel y Supabase a nombre de la empresa (ver sección 9). |
| Contacto por país | Teléfono, WhatsApp, email y dirección correctos de Perú y Ecuador. |
| País por defecto | A qué versión van los visitantes de otros países. |
| Diferencias de especificaciones | Validar cuáles de las 61 son reales. |
| Usuarios del panel | Quiénes van a editar y con qué rol. |
| Logos e imágenes | Logos en alta calidad (SVG si existen). |
| DNS | Quién administra el DNS de `power-fiber.net` y dónde está. |
| `app.power-fiber.net` | Qué es y si se enlaza desde el sitio nuevo. |

## 9. Conexión de cuentas

Las claves no se comparten por chat. El dueño de las cuentas hace la conexión:

1. **Supabase:** crear un proyecto (región São Paulo, la más cercana a los tres países) y un bucket de almacenamiento llamado `media`.
2. **Vercel:** importar el repositorio de GitHub `firezzx/powerfiber`.
3. **Variables de entorno en Vercel:** `DATABASE_URI`, `PAYLOAD_SECRET`, `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`. Los valores salen del panel de Supabase; el detalle va a estar en el README del proyecto.
