# Karate Guarsol — sitio web

Sitio estático (HTML + CSS + JS, sin build) de la Escuela de Karate Tradicional Guarsol, Sullana (Piura).

## Reemplazar fotos (mismo nombre de archivo)

Sube las fotos reales a `assets/img/` con estos nombres exactos:

| Archivo | Qué foto |
|---|---|
| `logo.webp` | Logo del águila Guarsol (pídeme activarlo en el menú cuando lo subas) |
| `sensei-arnaldo.webp` | Retrato del Sensei Arnaldo Guarnizo (vertical 4:5) |
| `sensei-johnpool.webp` | Retrato del Sensei Johnpool Guarnizo (vertical 4:5) |
| `hero.webp` | Foto principal de portada (horizontal) |
| `tournament.webp`, `kata.webp`, `gi.webp`, `adults.webp` | Galería (horizontales) |

Las fotos de galería actuales son de stock con licencia CC (créditos en el pie de página). Al reemplazarlas, actualiza ese texto.

## Activar WhatsApp

En `lib/manifest.js` escribe el número en `whatsapp` (ej. `"51987654321"`). Todos los botones pasan de Messenger a WhatsApp.

## Publicar

- **GitHub Pages:** Settings → Pages → Branch `main` / root.
- **Hostinger:** sube todo el contenido de la carpeta a `public_html` (incluye `.htaccess`).
- En cada actualización cambia `?v=AAAAMMDD` en `index.html`.
