# Neko · estampados a pedido

Web de ventas de Neko: remeras, tazas, bolsas y bases A4 estampadas con el diseño que quieras.
Hecha en React + Vite + TypeScript + Tailwind v4 por KRSp.

Publicada en: https://vgparedes.github.io/neko/

## Qué completar → Dónde

| Qué | Dónde |
|---|---|
| Número de WhatsApp | `src/contenido.ts` → `sitio.whatsapp` (549 + característica, sin espacios) |
| Link de Instagram | `src/contenido.ts` → `pie.instagram` |
| Precios | `src/contenido.ts` → `precio` de cada producto (número sin puntos) |
| Productos, colores y talles | `src/contenido.ts` → `productos` |
| Textos de todas las secciones | `src/contenido.ts` |
| Colores de la marca | `src/estilos/base.css` (arriba de todo) |
| Imagen al compartir el link | `public/img/compartir.jpg` (1200 × 630) |
| Página de KRSp en el pie | `src/contenido.ts` → `SITIO_KRSP` |

## Probar en la compu

```bash
npm install
npm run dev          # http://localhost:5173
npm run build && npm run preview   # la versión final, como se publica
```

## Publicar

Cada `git push` a `main` la compila y publica sola (`.github/workflows/deploy.yml`).
En el repo: **Settings › Pages › Source: GitHub Actions**.
