# AMARA Spa & Bienestar — Contexto del proyecto

Demo de landing page para un spa y centro de bienestar premium (RubioWorz, agencia web) — construido como "prueba técnica piloto" para evaluar calidad visual/velocidad en este nicho. Sitio estático de una sola página, sin backend, sin build tooling.

## Stack
HTML5 semántico + CSS con custom properties + JavaScript vanilla ES6+ (IIFE clásico, sin ES Modules).

## Estructura
```
index.html
styles.css
script.js
assets/images/raw/    # (vacío — ver decisión de alcance abajo)
assets/images/webp/   # (vacío — ver decisión de alcance abajo)
```

## Decisión de alcance: testimonios en vez de galería de fotos
El brief ofrecía "Testimonios O Galería Visual" como alternativas. Se eligió testimonios explícitamente para no repetir por quinta vez seguida el mismo pendiente de fotografía (LUME Store, La Vista Inmobiliaria, AURELIA Real Estate y APEX MotorTech ya quedaron con ese pendiente por el límite diario de generación IA agotado). Los testimonios no dependen de ninguna fotografía y permiten entregar esta sección 100% terminada.

## Convenciones
- Paleta spa-luxury CLARA (crema cálido + salvia + dorado suave) — a diferencia de los proyectos oscuros recientes (AURELIA, APEX), aquí la trampa de contraste está en los tonos CLAROS del acento, no en los oscuros: `--sage` y `--gold` (claros) fallan como texto sobre crema (2.81:1 / 2.20:1) incluso en tamaño grande; se usan solo de forma decorativa. `--sage-deep` (5.11:1) y `--gold-deep` (3.92:1, solo texto grande/íconos) son las variantes seguras. Ver comentario completo en `styles.css`.
- **Navbar glassmorphism flotante** (no pegado al borde superior): `position: sticky; top: 12px` + `border-radius: 999px` + `backdrop-filter: blur(16px) saturate(160%)`, con `margin: 0 12px` para que "flote" separado de los bordes de la pantalla.
- **Filtro combinado categoría + duración**: mismo patrón que el resto de la serie — pestañas de categoría + `<select>` de duración se aplican juntos en `applyFilters()`.
- **Cotizador de citas (modal)**: el `<select>` de servicios se puebla dinámicamente leyendo los atributos `data-*` de los botones "Reservar" de cada tarjeta — una sola fuente de verdad, no una lista duplicada a mano en el HTML. El botón de confirmación permanece `disabled` hasta que servicio + fecha + nombre estén completos (hora y notas son opcionales); se verificó explícitamente en QA.
- Fecha mínima del selector de fecha construida en hora LOCAL (no `toISOString()`), mismo criterio que Velocity/REDLINE — evita bloquear el día actual en Honduras (UTC-6) entre medianoche y las 6 a.m.
- Sin animación de pulso en el botón flotante de WhatsApp (a diferencia de AURELIA/APEX) — no se pidió en este brief, así que no se agregó por defecto.
- `scroll-margin-top: 100px` en `section[id]` para compensar el navbar flotante.

## Integridad de datos (regla estricta — igual que el resto de la serie)
- **Catálogo de servicios, duraciones, precios**: `[DATOS DE EJEMPLO]`, disclaimer visible junto al encabezado.
- **Testimonios**: contenido de demostración con disclaimer de sección, no corresponde a clientes reales.
- **Teléfono/WhatsApp real**: NO se inventó. Placeholder no funcional (`50400000000`).
- **Dirección, horario**: `[PENDIENTE: Confirmar ...]` en la sección de reservas y el footer.

## Estándar de Entregas (regla obligatoria de la agencia)
- Todo proyecto finalizado queda **publicado en GitHub Pages inmediatamente después del QA**, sin esperar confirmación adicional para ese paso puntual.
- Al terminar cada entrega, reportar: (1) URL pública HTTPS de GitHub Pages, (2) instrucciones del servidor local (`python3 -m http.server`, puerto siguiente libre si el default ya está ocupado por otro proyecto de la agencia).
- Servidor local corriendo en segundo plano apenas se termine de construir o editar el proyecto.

## Restricciones
- No usar frameworks/librerías pesadas (Bootstrap, Tailwind CDN, jQuery, Swiper).
