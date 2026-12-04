# Publicación en Vercel y Supabase

Igual que en el proyecto Sawerin: **Vercel conectado al repositorio** y **Supabase conectado a Vercel con la integración oficial**. Las variables de la base de datos y del almacenamiento llegan solas a Vercel: no se copia ninguna clave a mano.

Qué hace el primer deploy, sin intervención:

1. Crea las tablas en la base de Supabase (migraciones de `src/migrations/`).
2. Si la base está vacía, importa los 199 productos desde los sitios actuales.
3. Crea el bucket público `media` en Supabase Storage y sube ahí las imágenes.
4. Genera las páginas del sitio.

En los deploys siguientes la importación no se repite.

---

## Pasos (unos 10 minutos, una sola vez)

### 1. Proyecto en Vercel

1. En https://vercel.com, con la cuenta conectada a GitHub: **Add New → Project**.
2. Importar **`firezzx/powerfiber`**. Vercel detecta Next.js y toma la configuración de `vercel.json` (comando de build y región São Paulo).
3. **Deploy.** Este primer intento va a fallar porque todavía no hay base de datos. Es esperable.

### 2. Supabase, desde Vercel

1. En el proyecto de Vercel: pestaña **Storage** (o **Integrations → Marketplace**) → **Supabase** → **Create** / **Connect**.
2. Si ya existe una organización de Supabase, elegirla; si no, se crea en el momento.
3. Región: **São Paulo (sa-east-1)**, la misma que el sitio.
4. Conectar el proyecto de Supabase al proyecto **powerfiber** de Vercel, para los entornos **Production** y **Preview**.

La integración carga sola `POSTGRES_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`) y otras.

### 2 (alternativa). Supabase desde otra cuenta, cargando 3 variables

Si el equipo de Vercel ya tiene la integración de Supabase conectada a otra cuenta (por ejemplo, la de otro proyecto) y PowerFiber tiene que usar una cuenta distinta, no se usa la pestaña **Storage**: se crea el proyecto en la otra cuenta y se cargan tres variables a mano. Así la integración existente no se toca.

1. En una **ventana de incógnito** (para no entrar con la sesión de la otra cuenta), crear la cuenta nueva en https://supabase.com, una organización (por ejemplo, `PowerFiber`) y el proyecto `powerfiber` en la región **South America (São Paulo)**. La contraseña de la base conviene que tenga solo letras y números.
2. Copiar tres datos del proyecto nuevo:

| Variable en Vercel | De dónde sale en Supabase |
|---|---|
| `POSTGRES_URL` | Botón **Connect** → **Transaction pooler** → la URI (puerto 6543), reemplazando `[YOUR-PASSWORD]` por la contraseña de la base. |
| `SUPABASE_URL` | **Project Settings → Data API** (o **API**) → **Project URL** (`https://<proyecto>.supabase.co`). |
| `SUPABASE_SECRET_KEY` | **Project Settings → API Keys** → **Secret key** (`sb_secret_…`). Si el proyecto muestra las claves clásicas, usar la `service_role` en una variable llamada `SUPABASE_SERVICE_ROLE_KEY`. |

3. En Vercel: proyecto **powerfiber** → **Settings → Environment Variables** → cargar las tres para **Production** y **Preview**.

### 3. Volver a desplegar

**Deployments → último deploy → Redeploy.** Tarda varios minutos porque descarga las imágenes de los sitios actuales. En el log se ve `Base vacía: se hace la carga inicial…` y luego `Productos: 199`.

### 4. Crear el administrador

Entrar enseguida a `https://<proyecto>.vercel.app/admin`: el panel pide crear el primer usuario, que queda como administrador. Hacerlo apenas termina el deploy (mientras no exista, cualquiera que entre a `/admin` podría crearlo).

Alternativa: antes del deploy, cargar en Vercel las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`, y el usuario se crea solo.

## Rama de producción

Vercel publica en producción la rama `main`. Mientras el trabajo esté en otra rama, o se pasa a `main` (por ejemplo, con un pull request) o se cambia en **Settings → Git → Production Branch**. Cualquier otra rama genera una versión de prueba con su propia dirección.

## Dominio (cuando el sitio esté aprobado)

1. En Vercel: **Settings → Domains** → agregar `power-fiber.net`, `www.power-fiber.net`, `pe.power-fiber.net` y `ec.power-fiber.net` (los dos últimos solo redirigen a `/pe` y `/ec`).
2. Crear en el DNS actual (probablemente el cPanel) los registros que indica Vercel.
3. **No tocar los registros MX**: son los del email.
4. Cargar `NEXT_PUBLIC_SERVER_URL` con el dominio definitivo (`https://www.power-fiber.net`) y volver a desplegar.

## Variables opcionales

| Variable | Para qué |
|---|---|
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Crear el primer administrador en la carga inicial. |
| `PAIS_POR_DEFECTO` | `ar`, `pe` o `ec`: a qué país van los visitantes de otros países. Por defecto, `ar`. |
| `SUBIR_IMAGENES` | `1` para copiar las imágenes al almacenamiento propio. Si no está, se usan los links a las imágenes del WordPress actual. |
| `IMAGENES_POR_PRODUCTO` | Con `SUBIR_IMAGENES`, cuántas imágenes copiar por producto. Por defecto, 3; `todas` para todas. |
| `PAYLOAD_SECRET` | Secreto propio para las sesiones del panel. Si no está, se deriva de la clave de servicio de Supabase. |
| `DB_POOL_MAX` | Conexiones a la base por instancia. Por defecto, 3 en Vercel. |

## Imágenes de los productos

La carga inicial no copia las imágenes: guarda los links a las del WordPress actual (`www.power-fiber.net/wp-content/...`). Así la carga tarda segundos y no ocupa espacio en Supabase. Las imágenes que se suban desde el panel reemplazan a esos links en cada producto.

**Antes de apagar los WordPress** hay que copiar las imágenes, porque si no dejan de verse: correr `pnpm seed` con `SUBIR_IMAGENES=1` contra la base de producción, o cargar esa variable en Vercel y volver a desplegar (el deploy las copia si todavía no hay ninguna imagen subida).

## Si algo falla

- **"No se pudo crear el bucket":** revisar que la integración haya cargado `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`) en **Settings → Environment Variables**.
- **Error de conexión a la base:** revisar que exista `POSTGRES_URL` en las variables del proyecto y que el deploy sea posterior a conectar la integración.
- **Subir archivos de más de 4,5 MB desde el panel:** Vercel limita el tamaño de cada envío. Achicar la imagen antes de subirla.
- **Volver a importar desde cero:** borrar los productos desde el panel (o vaciar la base en Supabase) y volver a desplegar.
