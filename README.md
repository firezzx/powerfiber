# PowerFiber

Sitio web unificado de PowerFiber. Reemplaza los tres sitios actuales por país:

- Argentina: https://www.power-fiber.net/
- Perú: https://pe.power-fiber.net/
- Ecuador: https://ec.power-fiber.net/

El objetivo es tener **un solo sitio** con una mejor experiencia de usuario, en el que quede claro que cada país tiene su propio catálogo, sus datasheets y sus datos de contacto.

## Estado

Prototipo funcionando: sitio público por país y panel de administración, con los 199 productos reales migrados desde los tres WordPress. Todavía no está publicado.

## Tecnología

- **Next.js** (sitio público) + **Payload CMS** (panel en `/admin`), en una sola aplicación.
- Diseño: **Tailwind CSS v4**, componentes al estilo **shadcn/ui** sobre **Radix** (menús, pestañas, diálogos), **Motion** para animaciones y efectos al estilo **Magic UI**, **Embla** (carruseles y galería), **cmdk** (buscador rápido con Ctrl+K), **Vaul** (paneles del celular) y **Sonner** (avisos).
- **PostgreSQL** y **Supabase Storage** en producción, conectados a Vercel con la integración oficial Supabase ↔ Vercel (las variables llegan solas, como en el proyecto Sawerin).
- Hosting previsto: **Vercel**. Detalle y motivos en [`docs/02-propuesta-tecnica.md`](docs/02-propuesta-tecnica.md).

## Cómo funciona el país

| URL | Qué pasa |
|---|---|
| `/` | Redirige al país del visitante: el que eligió antes o el de su ubicación (cabecera de Vercel). |
| `/ar/…`, `/pe/…`, `/ec/…` | Cada país ve su catálogo, contacto y distribuidores. El selector del encabezado cambia de país sin perder la página. |
| `/pe/producto/x` (si `x` no se vende en Perú) | Muestra el producto con el aviso "no se comercializa en Perú", los países donde sí está y productos similares. |
| `pe.power-fiber.net/producto/x/` | Redirige (301) a `/pe/producto/x`. Igual con `ec.` y con las URLs sin país del sitio argentino. |

La lógica está en [`src/proxy.ts`](src/proxy.ts) y la lista de países en [`src/lib/paises.ts`](src/lib/paises.ts).

## Desarrollo local

Requisitos: Node.js 22 o superior, pnpm y PostgreSQL.

```bash
cp .env.example .env    # completar PAYLOAD_SECRET (openssl rand -hex 32)
pnpm install
pnpm seed               # migra los productos desde los sitios actuales y crea el usuario administrador
pnpm dev                # http://localhost:3000 (sitio) y http://localhost:3000/admin (panel)
```

Para publicar en Vercel y Supabase, ver [`docs/03-publicacion-vercel-supabase.md`](docs/03-publicacion-vercel-supabase.md). En cada deploy se aplican las migraciones de la base (`src/migrations/`) y, si la base está vacía, se hace la carga inicial de productos. Si se cambia el modelo de contenido (`src/collections/`), hay que generar una migración nueva con `pnpm migrate:create <nombre>`.

`pnpm seed` se puede correr varias veces: actualiza lo que ya existe. Por defecto no copia las imágenes: guarda los links a las del WordPress actual, que se siguen viendo mientras ese sitio esté en línea. Con `SUBIR_IMAGENES=1` las copia al almacenamiento propio (`IMAGENES_POR_PRODUCTO` indica cuántas por producto; `todas` para todas). Hay que hacerlo antes de apagar los WordPress. Al final muestra el email y la contraseña del administrador, si no había ninguno.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/collections/` | Modelo de contenido del panel: productos, categorías, marcas, países, distribuidores, imágenes, documentos y usuarios. |
| `src/app/(frontend)/[pais]/` | Páginas del sitio: portada, catálogo, categoría, ficha de producto y distribuidores. |
| `src/components/` | Encabezado, menú, pie, selector de país, tarjetas, catálogo y buscador rápido. |
| `src/components/ui/` | Componentes base (botón, insignia, pestañas, panel, carrusel). |
| `src/components/efectos/` | Efectos de animación (aparición, contador, cinta, haz de luz, luces de fibra). |
| `src/components/iconos/` | Íconos animados de [lucide-animated](https://lucide-animated.com). **Todos los íconos del sitio salen de acá**, a través de `<Icono nombre="…" />`. |
| `src/migrations/` | Migraciones de la base de datos. |
| `src/proxy.ts` | Detección de país y redirecciones desde los sitios viejos. |
| `scripts/importar-woocommerce.ts` | Migración desde los tres WordPress. |
| `scripts/datos/` | Contactos por país y distribuidores relevados de los sitios actuales. |

## Documentación

| Documento | Contenido |
|---|---|
| [`docs/01-analisis-sitios-actuales.md`](docs/01-analisis-sitios-actuales.md) | Relevamiento de los tres sitios actuales, problemas detectados y decisiones pendientes. |
| [`docs/02-propuesta-tecnica.md`](docs/02-propuesta-tecnica.md) | Tecnología elegida, manejo de países en un solo dominio, modelo de contenido, migración y costos. |
| [`docs/03-publicacion-vercel-supabase.md`](docs/03-publicacion-vercel-supabase.md) | Paso a paso para publicar en Vercel y Supabase, y para conectar el dominio. |
| [`docs/datos/inventario-productos.csv`](docs/datos/inventario-productos.csv) | Los 199 modelos del catálogo, con su disponibilidad por país y el estado de cada datasheet. |
