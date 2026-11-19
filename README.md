# Karate Guarsol — sitio web

Sitio estático (HTML + CSS + JS, sin build) de la Escuela de Karate Tradicional Guarsol, Sullana (Piura).

## Fotos

Todas las fotos son reales de la escuela. Originales en `assets/photos/source/`, versiones web (WebP) en `assets/img/`:

- `sensei-*.webp`: retratos recortados de los flyers; fondo unificado en oscuro con OpenAI (gpt-image-2), sin cambiar rostros.
- `grupo-torii.webp` (portada), `dojo-entrenamiento.webp`, `grupo-playa.webp`, `dojo-vertical.webp` (galería).
- `logo-emblema.webp`: emblema del águila sin fondo blanco (menú).

## Activar WhatsApp

WhatsApp activo: +51 916 493 901 (enlaces en `index.html` y `lib/manifest.js`).

## Publicar

- **GitHub Pages:** Settings → Pages → Branch `main` / root.
- **Hostinger:** sube todo el contenido de la carpeta a `public_html` (incluye `.htaccess`).
- En cada actualización cambia `?v=AAAAMMDD` en `index.html`.
