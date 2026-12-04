# Publicación en Vercel y Supabase

Guía paso a paso para publicar el sitio. Lleva unos 15 minutos. Las claves se cargan directamente en Vercel: no hace falta compartirlas con nadie.

Cómo funciona el primer deploy: Vercel crea las tablas en la base de datos, importa los productos desde los sitios actuales (con sus imágenes, que suben a Supabase) y genera las páginas. En los deploys siguientes la importación no se repite.

---

## 1. Supabase: base de datos y almacenamiento

1. Entrar a https://supabase.com y crear una cuenta (se puede usar la de GitHub).
2. **New project**:
   - Name: `powerfiber`
   - Database password: generar una y **guardarla** (se usa en el paso 3).
   - Region: **South America (São Paulo)**, la más cercana a los tres países.
3. **Cadena de conexión.** Botón **Connect** (arriba) → pestaña de conexión directa → **Transaction pooler**. Copiar la URI y reemplazar `[YOUR-PASSWORD]` por la contraseña del paso anterior. Tiene esta forma:
   ```
   postgresql://postgres.<proyecto>:<contraseña>@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
   ```
   Esta es la variable `DATABASE_URL`.
4. **Bucket de imágenes.** Menú **Storage** → **New bucket**:
   - Name: `media`
   - **Public bucket: activado** (las imágenes y datasheets son públicos).
5. **Acceso S3.** **Storage** → **Settings** (o **Project Settings → Storage**) → sección **S3 Connection**:
   - Activar la conexión por S3 si está desactivada.
   - Anotar el **Endpoint** (`https://<proyecto>.storage.supabase.co/storage/v1/s3`) y la **Region** (`sa-east-1`).
   - **New access key** → anotar el **Access key ID** y el **Secret access key** (el secreto se muestra una sola vez).

## 2. Vercel: el sitio

1. Entrar a https://vercel.com y crear una cuenta con GitHub.
2. **Add New → Project** → importar el repositorio **`firezzx/powerfiber`**.
   Vercel detecta Next.js y toma la configuración de `vercel.json` (comando de build y región São Paulo). No hay que cambiar nada de eso.
3. Antes de **Deploy**, abrir **Environment Variables** y cargar:

| Variable | Valor |
|---|---|
| `DATABASE_URL` | La URI del paso 1.3 |
| `PAYLOAD_SECRET` | Una cadena larga al azar (40 caracteres o más). Protege las sesiones del panel. |
| `S3_ENDPOINT` | Endpoint del paso 1.5 |
| `S3_REGION` | Region del paso 1.5 (`sa-east-1`) |
| `S3_BUCKET` | `media` |
| `S3_ACCESS_KEY_ID` | Access key ID del paso 1.5 |
| `S3_SECRET_ACCESS_KEY` | Secret access key del paso 1.5 |
| `S3_PUBLIC_URL` | `https://<proyecto>.supabase.co/storage/v1/object/public/media` (`<proyecto>` es el mismo código que aparece en el endpoint) |
| `ADMIN_EMAIL` | Email del primer administrador del panel |
| `ADMIN_PASSWORD` | Su contraseña (después se puede cambiar desde el panel) |

4. **Deploy.** El primer deploy tarda varios minutos porque descarga las imágenes de los sitios actuales. En el log se ve `Base vacía: se hace la carga inicial…` y luego `Productos: 199`.
5. Al terminar, Vercel muestra la dirección del sitio (`https://<algo>.vercel.app`). El panel está en `/admin`.

## 3. Rama de producción

Vercel publica en producción la rama principal del repositorio (`main`). Mientras el código esté en otra rama:

- o se pasa a `main` (por ejemplo, con un pull request),
- o se cambia en Vercel: **Settings → Git → Production Branch**.

Cualquier otra rama genera automáticamente una versión de prueba (preview) con su propia dirección.

## 4. Dominio (cuando el sitio esté aprobado)

1. En Vercel: **Settings → Domains** → agregar `power-fiber.net` y `www.power-fiber.net`, y también `pe.power-fiber.net` y `ec.power-fiber.net` (estos dos solo redirigen a `/pe` y `/ec`).
2. Vercel indica qué registros DNS crear (A o CNAME). Se cargan donde esté el DNS hoy (probablemente el cPanel).
3. **No tocar los registros MX**: son los del email y siguen igual.
4. Cargar la variable `NEXT_PUBLIC_SERVER_URL` con el dominio definitivo (`https://www.power-fiber.net`) y volver a desplegar.

## Variables opcionales

| Variable | Para qué |
|---|---|
| `PAIS_POR_DEFECTO` | `ar`, `pe` o `ec`: a qué país van los visitantes de otros países. Por defecto, `ar`. |
| `IMAGENES_POR_PRODUCTO` | Imágenes por producto en la carga inicial. Por defecto, 3; `todas` para todas. |
| `S3_CLIENT_UPLOADS` | `1` para subir archivos de más de 4,5 MB desde el panel (requiere configurar CORS en el bucket). |
| `DB_POOL_MAX` | Conexiones a la base por instancia. Por defecto, 3 en Vercel. |

## Si algo falla

- **El build falla al conectar con la base:** revisar que `DATABASE_URL` sea la del **Transaction pooler** (puerto 6543) y que la contraseña esté bien escrita (si tiene caracteres especiales, conviene generar una sin ellos).
- **Las imágenes no se ven:** revisar que el bucket `media` sea **público** y que `S3_PUBLIC_URL` termine en `/public/media`.
- **Volver a importar desde cero:** borrar los productos desde el panel (o vaciar la base en Supabase) y volver a desplegar.
