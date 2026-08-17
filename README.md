# AMARA Spa & Bienestar — Demo RubioWorz

Sitio de demostración para un spa y centro de bienestar premium. Estático, sin backend, sin build tooling.

## Cómo verlo localmente

```bash
python3 -m http.server 8000
```

Abrir `http://localhost:8000` en el navegador.

## Checklist antes de publicar como sitio real de un cliente

- [ ] Reemplazar el número de WhatsApp de ejemplo (`50400000000`) en `index.html` y `script.js`.
- [ ] Reemplazar el catálogo de ejemplo (servicios, duraciones, precios) por la carta real del spa.
- [ ] Reemplazar los testimonios de ejemplo por reseñas reales de clientes (o quitar la sección).
- [ ] Reemplazar los campos `[PENDIENTE: ...]` (dirección, horario, teléfono, redes sociales).
- [ ] Si el cliente prefiere una galería de fotos del espacio en vez de (o además de) los testimonios, se puede agregar reutilizando el patrón de galería con lightbox de otros proyectos RubioWorz.
