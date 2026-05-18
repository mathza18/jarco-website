# Landing Page — Consolidación Multi-página a Single Page

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir el sitio JARCO de 3 páginas (index + servicios + contacto) a una única landing page, eliminando archivos muertos y actualizando todos los links internos a anclas.

**Architecture:** Toda la funcionalidad de las páginas secundarias ya existe en `scripts/Sections.jsx` como componentes React (Header, Hero, Services, Steps, Stats, Clients, Coverage, FAQ, Contact, Footer). Solo hay que eliminar los archivos huérfanos, simplificar el Header y corregir los `href` que aún apuntan a `contacto.html` o `servicios.html`.

**Tech Stack:** HTML estático, React 18 (CDN, sin build step), Babel standalone (CDN), CSS custom properties, Formsubmit.co para el formulario.

---

## Mapa de archivos

| Archivo | Acción | Cambio |
|---|---|---|
| `servicios.html` | **ELIMINAR** | Página huérfana |
| `contacto.html` | **ELIMINAR** | Página huérfana |
| `scripts/PageServicios.jsx` | **ELIMINAR** | Solo lo usaba `servicios.html` |
| `scripts/PageContacto.jsx` | **ELIMINAR** | Solo lo usaba `contacto.html` |
| `scripts/Sections.jsx` | **MODIFICAR** | Header, Hero, Services, Clients |
| `index.html` | **MODIFICAR** | Eliminar `scrollToContact` y `onCta` |
| `sitemap.xml` | **MODIFICAR** | Eliminar entradas de páginas eliminadas |

---

## Task 1: Eliminar archivos de páginas secundarias

**Files:**
- Delete: `servicios.html`
- Delete: `contacto.html`
- Delete: `scripts/PageServicios.jsx`
- Delete: `scripts/PageContacto.jsx`

- [ ] **Step 1: Eliminar los cuatro archivos**

```bash
rm /home/thiseze/Imágenes/site/servicios.html
rm /home/thiseze/Imágenes/site/contacto.html
rm /home/thiseze/Imágenes/site/scripts/PageServicios.jsx
rm /home/thiseze/Imágenes/site/scripts/PageContacto.jsx
```

- [ ] **Step 2: Verificar que se eliminaron**

```bash
ls /home/thiseze/Imágenes/site/*.html
ls /home/thiseze/Imágenes/site/scripts/
```

Esperado: solo `index.html` en raíz; en scripts solo `Icon.jsx` y `Sections.jsx`.

- [ ] **Step 3: Commit**

```bash
cd /home/thiseze/Imágenes/site
git add -A
git commit -m "chore: eliminar páginas secundarias y sus scripts"
```

---

## Task 2: Simplificar el componente Header en Sections.jsx

**Files:**
- Modify: `scripts/Sections.jsx` — componente `Header`

El Header actual detecta en qué página está (`isHome`, `isServicios`, `isContacto`) y tiene una función `link()` que construye rutas relativas. Todo eso desaparece. Los links del menú pasan a ser anclas simples.

- [ ] **Step 1: Reemplazar el componente Header completo**

Localiza el bloque que empieza con `const Header = ({ onCta }) => {` y termina con `};` (justo antes de `const Hero`). Reemplázalo con:

```jsx
const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="jr-header">
      <div className="jr-container jr-header__inner">
        <a className="jr-logo" href="#home" aria-label="JARCO — inicio">
          <img src="assets/logo.svg" alt="JARCO Servicios Sanitarios 24/7" width="180" height="115" />
        </a>
        <nav className="jr-nav" aria-label="Navegación principal">
          <a href="#home" className="jr-nav__link">Inicio</a>
          <a href="#servicios" className="jr-nav__link">Servicios</a>
          <a href="#proceso" className="jr-nav__link">Cómo trabajamos</a>
          <a href="#cobertura" className="jr-nav__link">Cobertura</a>
          <a href="#contactanos" className="jr-nav__link">Contáctanos</a>
        </nav>
        <div className="jr-header__cta">
          <a className="jr-header__phone" href={`tel:${PHONE_TEL}`}>
            <Icon name="phone" size={16} stroke={2.5} /> {PHONE_DISPLAY}
          </a>
          <a className="jr-btn jr-btn--primary jr-btn--md" href="#contactanos">
            <span>Cotizar</span><Icon name="arrow" size={16} stroke={2.5} />
          </a>
        </div>
        <button className="jr-header__burger" onClick={() => setOpen(v => !v)} aria-label="Abrir menú" aria-expanded={open}>
          <Icon name={open ? "close" : "menu"} size={22} stroke={2.5} />
        </button>
      </div>
      {open && (
        <div className="jr-mobile-nav">
          <a href="#home" onClick={close}>Inicio</a>
          <a href="#servicios" onClick={close}>Servicios</a>
          <a href="#proceso" onClick={close}>Cómo trabajamos</a>
          <a href="#cobertura" onClick={close}>Cobertura</a>
          <a href="#contactanos" onClick={close}>Contáctanos</a>
          <a href={`tel:${PHONE_TEL}`} className="jr-mobile-nav__phone">
            <Icon name="phone" size={16} stroke={2.5} /> {PHONE_DISPLAY}
          </a>
          <a className="jr-btn jr-btn--primary jr-btn--lg" href="#contactanos" onClick={close} style={{ width: '100%', justifyContent: 'center' }}>
            <span>Cotizar urgencia</span><Icon name="arrow" size={18} stroke={2.5} />
          </a>
        </div>
      )}
    </header>
  );
};
```

- [ ] **Step 2: Verificar en el navegador que el menú funciona**

Abre http://localhost:3000 y comprueba:
- Los 5 links del menú desktop scrollean a la sección correcta
- El menú hamburguesa (móvil) se abre y cierra correctamente
- Los links del menú móvil scrollean a la sección y cierran el menú
- El botón "Cotizar" scrollea a `#contactanos`

- [ ] **Step 3: Commit**

```bash
cd /home/thiseze/Imágenes/site
git add scripts/Sections.jsx
git commit -m "refactor(header): simplificar a anclas de una sola página"
```

---

## Task 3: Actualizar links internos en Hero, Services y Clients

**Files:**
- Modify: `scripts/Sections.jsx` — componentes `Hero`, `Services`, `Clients`

Hay tres lugares en `Sections.jsx` donde `href="contacto.html"` aún apunta a la página eliminada.

- [ ] **Step 1: Hero — botón de la tarjeta lateral**

En el componente `Hero`, localiza la tarjeta (`jr-hero__card`) y reemplaza:

```jsx
// ANTES
<a className="jr-btn jr-btn--primary jr-btn--lg" href="contacto.html" style={{ width: '100%', justifyContent: 'center' }}>
  <span>Ir al formulario</span><Icon name="arrow" size={18} stroke={2.5} />
</a>
```

por:

```jsx
// DESPUÉS
<a className="jr-btn jr-btn--primary jr-btn--lg" href="#contactanos" style={{ width: '100%', justifyContent: 'center' }}>
  <span>Ir al formulario</span><Icon name="arrow" size={18} stroke={2.5} />
</a>
```

- [ ] **Step 2: Services — link "Solicitar visita" en cada tarjeta**

En el componente `Services`, dentro del `.map()` de tarjetas, reemplaza:

```jsx
// ANTES
<a href="contacto.html" className="jr-card__more">Solicitar visita <Icon name="arrow" size={14} stroke={2.5} /></a>
```

por:

```jsx
// DESPUÉS
<a href="#contactanos" className="jr-card__more">Solicitar visita <Icon name="arrow" size={14} stroke={2.5} /></a>
```

- [ ] **Step 3: Clients — botón "Solicitar propuesta"**

En el componente `Clients`, reemplaza:

```jsx
// ANTES
<a className="jr-btn jr-btn--secondary jr-btn--lg" href="contacto.html">
  <span>Solicitar propuesta</span><Icon name="arrow" size={18} stroke={2.5} />
</a>
```

por:

```jsx
// DESPUÉS
<a className="jr-btn jr-btn--secondary jr-btn--lg" href="#contactanos">
  <span>Solicitar propuesta</span><Icon name="arrow" size={18} stroke={2.5} />
</a>
```

- [ ] **Step 4: Verificar que no queden referencias a contacto.html o servicios.html**

```bash
grep -n "contacto.html\|servicios.html" /home/thiseze/Imágenes/site/scripts/Sections.jsx
```

Esperado: sin resultados (output vacío).

- [ ] **Step 5: Verificar en el navegador**

En http://localhost:3000:
- Hacer clic en "Ir al formulario" en el Hero → scrollea a `#contactanos`
- Hacer clic en "Solicitar visita" en cualquier tarjeta de servicio → scrollea a `#contactanos`
- Hacer clic en "Solicitar propuesta" en la sección empresas → scrollea a `#contactanos`

- [ ] **Step 6: Commit**

```bash
cd /home/thiseze/Imágenes/site
git add scripts/Sections.jsx
git commit -m "fix: reemplazar todos los href a contacto.html por #contactanos"
```

---

## Task 4: Limpiar index.html

**Files:**
- Modify: `index.html` — inline script del App component

El `App` en `index.html` define `scrollToContact` y la pasa como `onCta` al `Header`. Ambas son código muerto desde Task 2 (el Header ya no acepta `onCta`).

- [ ] **Step 1: Eliminar scrollToContact y el prop onCta**

En el `<script type="text/babel">` dentro de `index.html`, reemplaza:

```jsx
// ANTES
function App() {
  // "onCta" still kept for the header's Cotizar button — just scrolls to contact section
  const scrollToContact = () => {
    document.getElementById('contactanos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <React.Fragment>
      <TopBar />
      <Header onCta={scrollToContact} />
```

por:

```jsx
// DESPUÉS
function App() {
  return (
    <React.Fragment>
      <TopBar />
      <Header />
```

- [ ] **Step 2: Verificar que el sitio carga sin errores**

Abre http://localhost:3000 y la consola del navegador (F12). No debe haber errores de JavaScript.

- [ ] **Step 3: Commit**

```bash
cd /home/thiseze/Imágenes/site
git add index.html
git commit -m "chore(index): eliminar scrollToContact y prop onCta obsoleto"
```

---

## Task 5: Actualizar sitemap.xml

**Files:**
- Modify: `sitemap.xml`

- [ ] **Step 1: Eliminar las entradas de servicios.html y contacto.html**

En `sitemap.xml`, eliminar estos dos bloques completos:

```xml
<!-- ELIMINAR ESTE BLOQUE -->
<url>
  <loc>https://www.jarco.cl/servicios.html</loc>
  <changefreq>monthly</changefreq>
  <priority>0.95</priority>
</url>

<!-- ELIMINAR ESTE BLOQUE -->
<url>
  <loc>https://www.jarco.cl/contacto.html</loc>
  <changefreq>monthly</changefreq>
  <priority>0.9</priority>
</url>
```

- [ ] **Step 2: Verificar que el sitemap no tiene referencias eliminadas**

```bash
grep -n "servicios.html\|contacto.html" /home/thiseze/Imágenes/site/sitemap.xml
```

Esperado: sin resultados.

- [ ] **Step 3: Commit**

```bash
cd /home/thiseze/Imágenes/site
git add sitemap.xml
git commit -m "chore(seo): eliminar servicios.html y contacto.html del sitemap"
```

---

## Task 6: Verificación final integral

- [ ] **Step 1: Verificar que no quedan referencias a páginas eliminadas en todo el proyecto**

```bash
grep -rn "servicios.html\|contacto.html\|PageServicios\|PageContacto" /home/thiseze/Imágenes/site --include="*.html" --include="*.jsx" --include="*.js" --include="*.css" --include="*.xml"
```

Esperado: sin resultados.

- [ ] **Step 2: Verificar el sitio completo en el navegador**

Con el servidor corriendo en http://localhost:3000, comprobar:
1. La página carga sin errores en consola (F12)
2. El menú de navegación funciona: todos los links scrollean a la sección correcta
3. El menú móvil (hamburguesa) funciona y se cierra al seleccionar un link
4. El botón "Cotizar" del header scrollea a `#contactanos`
5. El botón "Llamar ahora" del Hero abre el marcador telefónico
6. El botón "WhatsApp 24/7" abre WhatsApp
7. Las tarjetas de servicio: "Solicitar visita" scrollea a `#contactanos`
8. La sección Empresas: "Solicitar propuesta" scrollea a `#contactanos`
9. El formulario de contacto envía correctamente (probar con datos reales o verificar que el `fetch` se dispara)
10. El botón flotante de WhatsApp funciona

- [ ] **Step 3: Commit final si hay cambios pendientes**

```bash
cd /home/thiseze/Imágenes/site
git status
git add -A
git commit -m "chore: consolidación a landing page única — verificación final"
```
