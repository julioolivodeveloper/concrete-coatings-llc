# Concrete Coatings LLC — sitio web

Sitio estático bilingüe (inglés en la raíz, español en `/es/`) para Concrete Coatings LLC,
1001 McKenzie Ave, Panama City, FL 32401 · (912) 230-6978.

## Comandos
- `npm run photos` — procesa `source-photos/` a WebP (3 tamaños), saca del logo del cliente
  (`brand/logo.png`) la versión horizontal, el ícono y los favicons, y genera las texturas
  ilustrativas del antes/después, el logo PNG, el ícono y la imagen para redes (`og-image.jpg`).
  Solo hace falta cuando cambian las fotos.
- `npm run build` — genera todo `dist/` para la demo en GitHub Pages
  (prefijo `/concrete-coatings-llc`, `noindex`).
- `npm run build:live` — versión para el dominio del cliente (`SITE_URL=https://dominio npm run build:live`),
  sin prefijo y con indexación.
- `npm run preview` — servidor local en http://127.0.0.1:4321/concrete-coatings-llc/

## Fotos
- `source-photos/` — fotos reales del cliente (galería, proyectos, portada).
- `stock-photos/` — fondos de las 6 tarjetas de servicios del inicio, exportados del Canva Pro de Julio
  (ver `stock-photos/CREDITS.md`). No son trabajos del cliente: no usarlas en la galería.

## Dónde está cada cosa
- `scripts/data/business.mjs` — datos del negocio, fotos, proyectos, reseñas, `freeEstimates`
  y `beforeAfter` (pares reales de antes/después; vacío hasta tener fotos "antes").
- `scripts/data/services.mjs` — 15 servicios (EN/ES) y los 4 pasos de proceso por familia.
- `scripts/data/areas.mjs` — 15 zonas de servicio (EN/ES) con coordenadas para el mapa.
- `scripts/data/blog.mjs` — artículos del blog (EN/ES, markdown sencillo).
- `scripts/data/faq.mjs` — preguntas frecuentes.
- `scripts/pages.mjs` — plantillas de cada página. `scripts/lib.mjs` — encabezado, pie,
  ventana de contacto, chat y utilidades. `scripts/build.mjs` — genera páginas, base del chat,
  sitemap y robots.
- `src/styles.css`, `src/app.js` — diseño y comportamiento (se copian a `dist/assets/` con hash).

No edites HTML de `dist/` a mano: cambia los datos y vuelve a correr `npm run build`.
Cada texto nuevo necesita su versión en español.

## Pendiente del cliente
Correo, horario, redes sociales, más fotos de trabajos (incluidas fotos "antes"),
confirmar que las cotizaciones son gratis y el dominio definitivo.
