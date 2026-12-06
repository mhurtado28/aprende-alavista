# Aprende a la vista

Sitio web de Aprende a la vista: ebooks en PDF que explican cada tema con un dibujo.
Hoy están Inglés a la vista y Francés a la vista; Física, Química y Medicina salen como "Muy pronto".

Hecho con React y Vite.

## Usarlo

```bash
npm install
npm run dev      # servidor local
npm run build    # versión para publicar, en dist/
```

## Dónde se cambia cada cosa

- `src/data/libros/`: un archivo por libro (temario, muestra, precios, textos).
  Física, Química y Medicina tienen contenido provisional.
- `src/data/ventas.js`: los enlaces a las páginas de venta.
- `public/logo/`: el logo en sus tres versiones.
