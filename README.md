# JARCO — Sitio Web

Sitio responsive y SEO-optimizado de **JARCO Servicios Sanitarios 24/7**, listo para deploy en **Vercel**.

> **Slogan:** Atención inmediata a urgencias de destape y fugas 24/7
> **Cobertura:** Región Metropolitana de Chile
> **Contacto:** +56 9 6849 3203 · mathzamora18@gmail.com
> **Razón social:** Obras Menores · RUT 12.284.841-8

---

## 📁 Estructura

```
site/
├── index.html              Home — sitio one-pager con resumen de todas las secciones
├── servicios.html          Página de servicios en profundidad + mantención empresas
├── contacto.html           Página de contacto con formulario de 3 modos (urgencia/cotización/mantención)
├── assets/                 Logo, imágenes, OG cover
│   ├── logo.svg            Logo oficial (versión sin teléfono)
│   ├── og-cover.png        1200×630 para previews en redes sociales
│   └── *.jpeg              Fotos de servicios
├── styles/
│   ├── tokens.css          Variables CSS (colores, tipografías, escalas)
│   └── site.css            Estilos del sitio
├── scripts/
│   ├── Icon.jsx            Set de íconos SVG inline
│   ├── Sections.jsx        Componentes compartidos (Header, Footer, Hero home, FAQ, etc)
│   ├── PageServicios.jsx   Componentes específicos de servicios.html
│   └── PageContacto.jsx    Componentes específicos de contacto.html
├── vercel.json             Configuración de cache y headers
├── package.json            Metadata + script `npm run dev` para preview local
├── robots.txt              Indexación abierta para buscadores
├── sitemap.xml             Mapa del sitio
└── README.md               Este archivo
```

## 🗂 Páginas

### `index.html` — Home
Sitio one-pager con: Hero · Servicios (resumen) · Cómo trabajamos · Cifras · Para empresas · Cobertura · FAQ · Contacto resumido · Footer.

### `servicios.html` — Servicios en profundidad
- **Hero** de servicios.
- **6 servicios en detalle** (alternados left/right): introducción, qué incluye, cuándo llamar, CTAs.
- **Mantención empresas**: 4 segmentos de cliente (edificios, hoteles, colegios, industria) + qué incluye un contrato + CTA a propuesta.
- **Garantías** (cotización antes de empezar, garantía por escrito, 24/7 sin recargo).
- **Cifras** + Footer.

### `contacto.html` — Contacto y cotización
- **Hero** de contacto.
- **Canales** (llamada · WhatsApp · correo) en tarjetas.
- **Formulario con 3 tabs**:
  - **Urgencia** (campos mínimos, descripción obligatoria)
  - **Cotización** (campos completos + cuándo)
  - **Mantención empresa** (incluye campo Empresa/recinto)
- **Proceso de cotización** (4 pasos: contacto → visita → cotización → trabajo).
- **FAQ** + Footer.

## 🚀 Deploy en Vercel — pasos

### Opción A · Sin instalar nada (recomendada)

1. Crea una cuenta en [vercel.com](https://vercel.com) (gratis para sitios personales).
2. Sube esta carpeta `site/` como un repo en GitHub/GitLab/Bitbucket, o arrástrala directamente al dashboard.
3. En Vercel: **Add New → Project → Import**.
4. **Framework Preset: Other** · **Root directory: `site/`** (o `.` si subiste solo el contenido de site/).
5. **Build command**: dejar vacío.
6. **Output directory**: dejar vacío (sirve `index.html` directo).
7. Clic en **Deploy**.

Vercel te dará una URL `https://jarco-xxxx.vercel.app`. Puedes conectar tu dominio (`jarco.cl`) desde Settings → Domains.

### Opción B · Con la CLI

```bash
npm i -g vercel
cd site
vercel        # primer deploy (preview)
vercel --prod # deploy a producción
```

## ✉️ Activar el formulario (importante — un solo paso)

El form usa **[Formsubmit.co](https://formsubmit.co)** — servicio gratuito, sin signup, que envía cada solicitud directamente a tu Gmail.

**La primera vez que alguien envíe el formulario en producción**:

1. Formsubmit te enviará un correo de verificación a `mathzamora18@gmail.com`.
2. Abre ese correo y haz clic en **"Confirm Email"**.
3. Listo — desde ese momento todos los envíos llegarán a tu gmail con el formato:

   > **Asunto:** `[JARCO] Nueva solicitud · <Servicio> · <Nombre>`
   >
   > Nombre · Teléfono · Email · Comuna · Servicio · Mensaje

⚠️ **Hasta que confirmes ese correo de verificación**, los envíos del formulario **NO llegarán** a tu gmail. Por eso te recomiendo: cuando subas el sitio, hazle un envío de prueba tú mismo y confirma desde tu bandeja de entrada.

### Cambiar el destino del formulario

El email está hardcodeado en `scripts/Sections.jsx`:

```js
const EMAIL = "mathzamora18@gmail.com";
```

Cambia esa línea y haz un nuevo deploy si quieres apuntar a otro correo.

### Más anti-spam

Formsubmit tiene reCAPTCHA opcional. Si recibes spam, en `Sections.jsx` cambia:
```js
_captcha: "false"  →  _captcha: "true"
```

## 🛠 Preview local

```bash
cd site
npx serve . -p 3000
# abre http://localhost:3000
```

(o simplemente abre `index.html` con un servidor estático — VS Code Live Server, Python `python -m http.server`, etc.)

## 🎨 Personalización rápida

| Quiero cambiar… | Archivo |
|---|---|
| Color primario / tipografías | `styles/tokens.css` (CSS vars en `:root`) |
| Layout / espaciados / hovers | `styles/site.css` |
| Lista de servicios | `scripts/Sections.jsx` — array `SERVICES` |
| Lista de comunas | `scripts/Sections.jsx` — array `COMUNAS` |
| FAQs | `scripts/Sections.jsx` — array `FAQ_ITEMS` |
| Cifras (500, <60 min, etc) | `scripts/Sections.jsx` — componente `Stats` |
| Teléfono / email / WhatsApp | `scripts/Sections.jsx` — constantes arriba |
| Meta SEO + Schema.org | `index.html` (en `<head>`) |

## 📊 SEO incluido

- `<title>` y meta description con palabras clave + teléfono
- Open Graph + Twitter Card con la OG image generada
- Schema.org `LocalBusiness` + `Plumber` con RUT, horario 24/7, área servida, catálogo de servicios
- Schema.org `FAQPage` (Google muestra estas preguntas en los resultados)
- HTML semántico (`<main>`, `<section>` con `aria-labelledby`, jerarquía H1→H3)
- `robots.txt` + `sitemap.xml`
- Geo meta (`geo.region=CL-RM`, `geo.placename`)
- Imágenes con `alt` descriptivo y `loading="lazy"`
- URLs canónicas
- Caché agresivo en `/assets/*` (1 año, immutable) via `vercel.json`

## 📝 Checklist post-deploy

- [ ] Confirmar email de verificación de Formsubmit (paso obligatorio arriba) **— se aplica a los formularios de `index.html` y de `contacto.html`**, ambos apuntan al mismo correo
- [ ] Conectar dominio `jarco.cl` desde Vercel Settings → Domains
- [ ] Actualizar URLs en `index.html` (canonical, og:url, schema.org `url`) y `sitemap.xml` si el dominio final no es `www.jarco.cl`
- [ ] Subir el sitio a [Google Search Console](https://search.google.com/search-console) y enviar el sitemap
- [ ] Registrar el negocio en [Google Business Profile](https://www.google.com/business/) — tan o más importante que el sitio para SEO local
- [ ] Probar el form de contacto, el botón de WhatsApp y los enlaces de teléfono desde un móvil real
