# Análisis de los sitios actuales de PowerFiber

**Fecha del relevamiento:** 04/12/2026
**Sitios analizados:**

| País | URL | Título del sitio |
|---|---|---|
| Argentina | https://www.power-fiber.net/ | SOLUCIONES PARA TU ISP • POWERFIBER - ARGENTINA |
| Perú | https://pe.power-fiber.net/ | SOLUCIONES PARA TU ISP • POWERFIBER - PERÚ |
| Ecuador | https://ec.power-fiber.net/ | SOLUCIONES PARA TU ISP • POWERFIBER - ECUADOR |

**Fuentes:** el HTML público de cada sitio, sus sitemaps (All in One SEO) y la API pública de WooCommerce (`/wp-json/wc/store/v1/products`). El inventario completo, producto por producto, está en [`datos/inventario-productos.csv`](datos/inventario-productos.csv).

---

## 1. Resumen

- Son **tres instalaciones de WordPress separadas** (Astra + Elementor + WooCommerce). Comparten casi todo el diseño y gran parte del catálogo, pero cada una se mantiene a mano y por su cuenta.
- **No es una tienda:** ningún producto tiene precio ni se puede comprar. WooCommerce se usa solo como **catálogo** de fichas técnicas. Los contactos comerciales son WhatsApp, el teléfono y la página de distribuidores.
- El catálogo unificado tiene **199 modelos distintos** (identificados por el código de modelo, por ejemplo `FIBER-ADSS-80-12`). **125 están en los tres países**; el resto varía según el país.
- Al estar duplicado en tres sitios, el contenido ya se desincronizó: hay datasheets rotos, especificaciones distintas para el mismo modelo, nombres distintos y datos de Argentina en los sitios de Perú y Ecuador.

## 2. Plataforma técnica

| | Argentina | Perú | Ecuador |
|---|---|---|---|
| WordPress | 7.1.5 | 7.0.9 | 7.1.5 |
| WooCommerce | 11.3.1 | 11.3.1 | 11.2.2 |
| Elementor | 4.4.2 | 4.4.2 | 4.3.2 |
| SEO | AIOSEO 5.0.6.1 | AIOSEO 5.0.6.1 | AIOSEO 5.0.5 |
| Tema | Astra | Astra | Astra |
| Chat | Joinchat (WhatsApp) | Joinchat | Joinchat |
| Analítica | Google Tag Manager | — | — |

Las versiones distintas confirman que cada sitio se actualiza por separado.

**Peso de la portada:** HTML de 340 a 540 KB, de 36 a 44 scripts y de 44 a 55 hojas de estilo por página. Es la carga típica de Elementor y afecta el rendimiento, sobre todo en celulares.

## 3. Estructura de cada sitio

### Páginas

| Página | AR | PE | EC |
|---|---|---|---|
| Inicio | ✓ | ✓ | ✓ |
| Distribuidores | ✓ | ✓ | ✓ |
| Videos | ✓ | ✓ | ✓ |
| Info Racks (landing) | ✓ | — | — |
| Info Conectores / "Powerclase" (landing) | ✓ | — | — |

Ninguno de los tres sitios tiene páginas de "Nosotros", "Contacto", certificaciones, garantía o descarga centralizada de documentación.

### Menú

- **Argentina y Ecuador:** PRODUCTOS (ADSS, DROP, CAJAS NAP / CAJAS, Cable CAT5e, Cable CAT6, Accesorios, Domos HD, Bullet HD, Easy HD, "Ver más"), DISTRIBUIDORES, VIDEOS, buscador de productos y el teléfono 0800.
- **Perú:** menú distinto: DISTRIBUIDORA, POWERFIBER, POWERLAN, POWERCAM, DISTRIBUIDORES, SOLUCIONES PARA TU ISP, VIDEOS.

### Portada (igual en los tres, cambian los productos destacados)

1. Hero "Unite a la familia POWER" con el selector de país (Argentina / Perú / Ecuador), que lleva a otro dominio.
2. "Nuevos ingresos": pestañas por marca (POWERFIBER / POWERLAN / POWERCAM) y carrusel "Descubrí lo nuevo".
3. "Potenciá tus habilidades con POWERFIBER": texto institucional.
4. "El servicio, nuestra pasión": cuatro bloques (Capacitaciones, Soporte y Call Center, Logística y despacho, Garantía y servicio técnico).
5. Footer con logos de las tres marcas.

### Ficha de producto

Breadcrumb → nombre → **Modelo** → descripción corta → botón **"Descargar datasheet" / "Hoja de datos"** (PDF) → categoría y marca → pestaña "Descripción" con la **tabla de información técnica** → productos relacionados.

Los datos técnicos están cargados como **tabla HTML dentro de la descripción**, no como atributos estructurados de WooCommerce. El link al datasheet también está escrito a mano en el texto.

### Otros

- **Catálogo PDF general:** `CATALOGO-POWERFIBER.pdf` (2025), enlazado desde los tres sitios.
- **`app.power-fiber.net`:** enlazado desde los tres sitios; falta confirmar qué es.
- **Videos:** 25 videos de YouTube (@POWERFIBER) con tutoriales, guías de armado y webinars. Es contenido educativo valioso para el público técnico de ISPs.

## 4. Catálogo

### Marcas

| Marca | AR | PE | EC |
|---|---|---|---|
| POWERFIBER (fibra óptica) | 138 | 118 | 108 |
| POWERLAN (cableado estructurado) | 32 | 32 | 28 |
| POWERCAM (cámaras HD) | 7 | 7 | 7 |
| **Total productos** | **177** | **159** | **143** |

### Disponibilidad por país (por código de modelo)

| Presencia | Modelos |
|---|---|
| AR + PE + EC | 125 |
| Solo AR | 37 |
| AR + PE | 14 |
| PE + EC | 15 |
| Solo PE | 5 |
| Solo EC | 2 |
| AR + EC | 1 |
| **Total único** | **199** |

Patrones visibles:

- **Argentina** tiene en exclusiva: racks murales desarmados, varios patchcords largos, pigtails preconectorizados Drop Flat, ADSS/ASU Span 80 de 4 km y cables UTP "estándar".
- **Perú y Ecuador** tienen ADSS/ASU Span 100 y Span 120 y la línea de cables "FAST UTP".
- **Ecuador** no tiene la línea DROP estándar ni OVAL; tiene DROP de acero de 2 km.

### Categorías

Las 25 categorías se repiten en los tres sitios, con algunos problemas:

- `NUEVO` se usa como categoría (68 productos en AR). En realidad es una etiqueta temporal.
- Hay duplicados: `HERRAMIENTA` y `HERRAMIENTAS`, `CAJAS` y `CAJAS NAP`. Argentina usa "CAJAS NAP" y Perú y Ecuador usan "CAJAS" para lo mismo.
- `HERRAJES` existe solo en Argentina.

## 5. Problemas detectados

### Contenido inconsistente entre países

- **61 modelos** tienen la tabla de especificaciones distinta según el país. Algunas diferencias son reales (por ejemplo, `FIBER-ASU-100-24` dice 7.5 mm de diámetro en AR y 7.35 mm en EC) y otras son errores de tipeo ("EXPESOR" en lugar de "ESPESOR").
- **7 modelos** tienen nombres distintos según el país. El caso más llamativo es `FIBER-RACK-ORG-4`: "ORGANIZADOR DE CABLEADO CON TAPA 2 UNIDADES" en AR y "ORGANIZADOR DE CABLEADO 1 UNIDAD" en PE/EC.
- **8 modelos** tienen una URL (slug) distinta según el país.
- El botón dice "Descargar datasheet" en un sitio y "Hoja de datos" en otro.

### Datasheets

Los PDFs están repartidos en **cuatro dominios** (`www.power-fiber.net`, `pe.power-fiber.net`, `www.pe.power-fiber.net` y `www.power-fiber.com.ar`), con versiones distintas del mismo archivo.

| País | Datasheet OK | Roto (404) | Sin verificar* |
|---|---|---|---|
| Argentina | 132 | 0 | 45 |
| Perú | 55 | 10 | 94 |
| Ecuador | 98 | **45 (31 %)** | 0 |

\* Están alojados en `www.power-fiber.com.ar` o `www.pe.power-fiber.net`, que no se pudieron consultar desde el entorno del análisis. Hay que verificarlos.

### Datos de Argentina en otros países

- El teléfono de atención **0800-362-4567** (línea gratuita argentina) aparece en Perú y Ecuador.
- La página de distribuidores de **Perú y Ecuador** incluye un distribuidor argentino (Espacio WISP, Liniers – CABA).
- El WhatsApp con número argentino solo está configurado en el sitio de Argentina.
- La moneda configurada en WooCommerce es ARS en los tres sitios. No se nota porque no hay precios, pero muestra que los sitios son copias del argentino.
- El copyright dice "© 2024" en AR y EC y "© 2026 … Powered by Tema Astra" en PE.

### Experiencia de usuario

- Cambiar de país te manda a **otro sitio**, y no a la misma página en el otro país: si estás viendo un producto, perdés el contexto.
- No queda claro qué productos están disponibles en cada país ni por qué un producto no aparece.
- El menú de Perú es distinto al de los otros dos.
- No hay forma clara de pedir una cotización desde la ficha del producto.
- Las páginas son pesadas (Elementor).
- Hay errores de tipeo en el contenido ("Tan Telmo", "INSERSIÓN", "EXPESOR").

### SEO

- Tres dominios compiten con contenido casi idéntico y no hay `hreflang` que le indique a Google qué versión corresponde a cada país.
- Hay datasheets y links rotos.

## 6. Identidad visual actual

- **Colores:** azul `#0098DA` (principal), celeste `#0FBBFF`, gris oscuro `#282829`, gris `#575757`, y fondos `#F2F5F7` / `#F9F6FE`.
- **Tipografías:** DM Sans (texto) y Poppins 600 (títulos).
- **Logos:** POWERFIBER, POWERLAN y POWERCAM, con versión en blanco.
- **Tono:** cercano y en voseo argentino ("Unite", "Descubrí", "Potenciá"), también en Perú y Ecuador.

## 7. Implicancias para el sitio unificado

Esto es lo que el análisis sugiere. Las decisiones están pendientes de aprobación (ver sección 8).

1. **Un solo catálogo maestro, con disponibilidad por país.** Cada modelo existe una sola vez y se marca en qué países se vende. Si una especificación o un datasheet cambian de verdad según el país, se cargan como una variante de ese país, no como un producto duplicado.
2. **Datos técnicos estructurados**, no como tabla HTML dentro del texto, para poder filtrar, comparar y mantener la coherencia.
3. **Datasheets en un solo lugar**, con una regla clara de cuál versión corresponde a cada país.
4. **El país como contexto de navegación:** que el usuario sepa siempre en qué país está, pueda cambiarlo sin perder la página en la que está, y vea claramente cuándo un producto no está disponible en su país.
5. **Datos de contacto, distribuidores y servicios definidos por país** (teléfono, WhatsApp, distribuidores, textos legales).
6. **Las 301 redirecciones** desde las URLs actuales de los tres dominios hacia el sitio nuevo, para no perder posicionamiento.

## 8. Decisiones pendientes

| # | Decisión | Opciones |
|---|---|---|
| 1 | **Plataforma** | (a) Seguir con WordPress en una sola instalación; (b) WordPress/WooCommerce como gestor de contenido con un frontend moderno aparte (headless); (c) sitio nuevo con un gestor de contenido moderno, sin WooCommerce (no se vende online). |
| 2 | **Estructura de URLs** | (a) Un dominio con carpetas por país: `power-fiber.net/ar/`, `/pe/`, `/ec/`; (b) mantener los subdominios pero con un solo sistema detrás. |
| 3 | **Quién carga el contenido** | Personas no técnicas (marketing, producto) o el equipo técnico. Esto define qué gestor de contenido conviene. |
| 4 | **Diseño** | Mantener la identidad actual y mejorar la experiencia, o hacer un rediseño completo. |
| 5 | **Diferencias reales entre países** | Validar con el negocio cuáles de las 61 diferencias de especificaciones son reales y cuáles son errores. |
| 6 | **Contacto por país** | Teléfono, WhatsApp y email correctos para Perú y Ecuador. |
| 7 | **`app.power-fiber.net`** | Qué es y cómo se integra con el sitio nuevo. |
| 8 | **Hosting y dominio** | Dónde se va a publicar y quién administra el DNS de `power-fiber.net`. |
| 9 | **Cotizaciones** | ¿Se agrega un formulario de "pedir cotización" por producto, y a quién le llega en cada país? |
