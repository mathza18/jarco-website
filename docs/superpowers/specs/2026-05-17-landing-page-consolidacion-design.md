# JARCO — Consolidación a Landing Page Única

**Fecha:** 2026-05-17  
**Estado:** Aprobado por usuario

---

## Objetivo

Convertir el sitio multi-página (index + servicios + contacto) en una única landing page que contenga todo el contenido necesario para convertir visitas en clientes. Eliminar páginas secundarias, sus scripts asociados y toda la lógica de navegación multi-página.

---

## Qué se elimina

| Archivo | Motivo |
|---|---|
| `servicios.html` | Absorbido por las secciones existentes en `index.html` |
| `contacto.html` | Formulario de contacto ya existe en `index.html` (`#contactanos`) |
| `scripts/PageServicios.jsx` | Solo lo usaba `servicios.html` |
| `scripts/PageContacto.jsx` | Solo lo usaba `contacto.html` |

---

## Estructura final de la landing (orden de secciones)

1. **TopBar** — barra superior con teléfono y badge 24/7
2. **Header** — logo + menú simplificado con anclas + botón Cotizar
3. **Hero** — CTA principal con botones de llamada y WhatsApp
4. **Services** — 6 tarjetas de servicio
5. **Steps** — 4 pasos (cómo trabajamos)
6. **Stats** — cifras clave (24/7, <60min, +500 urgencias, 100% garantía)
7. **Clients** — sección para empresas (mantención)
8. **Coverage** — comunas de la RM
9. **FAQ** — 5 preguntas frecuentes
10. **Contact** — formulario de contacto integrado
11. **Footer** — links, datos, legal
12. **WhatsAppFab** — botón flotante de WhatsApp

---

## Cambios en `scripts/Sections.jsx`

### Header
- **Eliminar:** lógica de detección de página (`isHome`, `isServicios`, `isContacto`, función `link()`)
- **Eliminar:** prop `onCta` (ya no se necesita; el botón Cotizar scrollea a `#contactanos` directamente)
- **Nav desktop:** `Inicio → /` · `Servicios → #servicios` · `Cómo trabajamos → #proceso` · `Cobertura → #cobertura` · `Contáctanos → #contactanos`
- **Nav móvil:** mismos links con anclas
- **Botón "Cotizar":** `href="#contactanos"` con scroll suave (ya activado por `html { scroll-behavior: smooth }`)

### Hero
- Card lateral: botón "Ir al formulario" → `href="#contactanos"`

### Services (tarjetas)
- Link "Solicitar visita" en cada tarjeta: `href="contacto.html"` → `href="#contactanos"`

### Clients (sección empresas)
- Botón "Solicitar propuesta": `href="contacto.html"` → `href="#contactanos"`

### Footer
- Links de navegación en columna "Empresa": actualizar `href="servicios.html"` → `href="#servicios"` (si los hay)
- Links a secciones ya usan `#id`, no requieren cambio mayor

---

## Cambios en `index.html`

### Schema.org
- **Eliminar** el nodo `FAQPage` como `@id` separado (queda integrado dentro del grafo del LocalBusiness — ya referenciado por la misma página)
- **No se eliminan** las ofertas de servicios del Schema.org, siguen siendo válidas para SEO

### Meta tags
- Mantener canonical a `https://www.jarco.cl/`
- Sin cambios en Open Graph o Twitter (ya apuntan al home)
- **Eliminar** el `<script>` que carga `PageServicios.jsx` y `PageContacto.jsx` (estos tags no existen en index.html — solo en las páginas secundarias)

---

## Cambios en `sitemap.xml`

- **Eliminar** entradas de `servicios.html` y `contacto.html`
- Conservar: `/`, `#servicios`, `#destape-alcantarillado`, `#destape-banos`, `#fugas-gas-agua`, `#fosas-septicas`, `#instalacion-artefactos`, `#cobertura`, `#contactanos`

---

## `vercel.json`

Sin cambios. No se necesitan redirects porque el sitio no estaba indexado públicamente con esas URLs aún.

---

## Lo que NO cambia

- Todo el CSS (`styles/tokens.css`, `styles/site.css`)
- `scripts/Icon.jsx`
- `scripts/Sections.jsx` (salvo los cambios puntuales de links)
- Todos los assets (imágenes, logo, og-cover)
- El formulario de contacto `Contact` en `Sections.jsx` — funciona correctamente
- La lógica de Formsubmit.co
- SEO del index.html (meta tags, structured data del LocalBusiness)

---

## Criterios de éxito

- El sitio corre completo desde `index.html` sin errores en consola
- Ningún link interno apunta a `servicios.html` o `contacto.html`
- El menú de navegación funciona con scroll suave a todas las secciones
- El formulario de contacto envía correctamente
- El botón WhatsApp FAB funciona
- `sitemap.xml` no contiene URLs de páginas eliminadas
