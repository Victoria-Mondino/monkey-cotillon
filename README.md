# Monkey Cotillón · Tienda online (maqueta front-end)

Abrí `index.html` en el navegador (no necesita instalación).

## Páginas
| Archivo | Qué es | En WooCommerce / Elementor |
|---|---|---|
| `index.html` | Home completo (13 secciones) | Página de inicio (una sección de Elementor por bloque `.mc-section--*`) |
| `categoria.html?cat=globos` · `?ocasion=navidad` · `?q=velas` | Listado con filtros, orden y vista grilla/lista | Theme Builder › Archivo de productos |
| `producto.html?id=pinata-estrella` | Ficha con galería, variantes, WhatsApp, "Completá tu fiesta", "Ideal para:" | Theme Builder › Producto individual |
| `combo.html` | Armá tu combo (3 pasos + resumen) | Composite Products / Product Bundles |
| `404.html` | Error con el mono | Theme Builder › 404 |

## Estructura
- `css/styles.css`: tokens, temas de temporada, componentes y secciones (prefijo `mc-`).
- `js/data.js`: datos de ejemplo (productos, ocasiones, combos) y **datos del local** (`MC.STORE`).
- `js/main.js`: header, footer, menú, carrito lateral, WhatsApp, mascota SVG y temporadas.
- `js/home.js`, `categoria.js`, `producto.js`, `combo.js`: lógica de cada página.

## Para cambiar
- **Número de WhatsApp**: `MC.STORE.whatsapp` en `js/data.js` (ahora es un placeholder).
- **Logo**: reemplazá `assets/logo-monkey.png` (ideal un SVG).
- **Temporada**: `data-season="base" | "navidad" | "anio-nuevo"` en `<html>`; el footer tiene un selector para previsualizar.
- **Fotos**: fotos de stock de Unsplash (licencia libre, uso comercial permitido) servidas desde su CDN, definidas con `photo`/`gallery` en `js/data.js`. Si una no carga, aparece un placeholder ilustrado. Reemplazarlas por fotos propias antes de publicar (en Woo: imagen destacada y galería).
- **Envío gratis**: `MC.STORE.freeShippingFrom` (hoy $60.000).
