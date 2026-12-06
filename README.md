# Fundación Chibuzú — Sitio web

[![Netlify Status](https://api.netlify.com/api/v1/badges/00000000-0000-0000-0000-0000000000/deploy-status)](https://fundacion-chibuzu-2026.netlify.app)

Sitio web oficial de la **Fundación Chibuzú**, ONG costarricense dedicada a la
protección de nacientes, ríos y el acceso a agua potable en comunidades rurales
y ASADAS de la microcuenca del Río Poás.

**En línea:** <https://fundacion-chibuzu-2026.netlify.app>

---

## ✨ Características

- **Sitio estático bilingüe** (Español / English) — 15 páginas por idioma.
- **SEO completo**: meta descriptions únicas, Open Graph con `og:image` por
  página, Twitter Cards `summary_large_image` y `canonical`.
- **Accesibilidad (WCAG)**: skip-link en todas las páginas, `alt` en imágenes,
  foco visible, tap targets ≥ 44 px y menú con `aria-label`.
- **Rendimiento**: imágenes WebP/AVIF responsive con `width`/`height` (CLS = 0),
  `preload` del hero (LCP) y fuente Inter vía Google Fonts.
- **Formularios Netlify Forms** con confirmación inmediata (toast) y
  redirección a `/gracias`. Honeypot anti-spam.
- **404 personalizada** bilingüe con enlaces a las secciones principales.
- **PWA**: `manifest.json`, service worker (`sw.js`) y iconos Apple Touch.

## 📁 Estructura

```
.
├── download/               # Sitio publicado (lo que sirve Netlify)
│   ├── index.html          # Página principal (ES)
│   ├── *.html              # 13 páginas hijas (ES)
│   ├── 404.html            # Página 404 personalizada (ES)
│   ├── en/                 # Espejo completo en inglés
│   ├── photos/             # Fotos optimizadas (.webp + .avif + .jpg)
│   ├── manifest.json       # PWA manifest
│   └── sw.js               # Service worker
├── scripts/                # Scripts de generación y mantenimiento
│   ├── build_site*.py      # Construcción del sitio
│   ├── fix_*.py            # Fixes SEO/accesibilidad/UX
│   └── verify_final*.py    # Verificación Playwright
├── netlify.toml            # Config de Netlify
└── .env.example            # Plantilla de variables (ver abajo)
```

## 🚀 Publicar en Netlify

El sitio ya está desplegado en
<https://fundacion-chibuzu-2026.netlify.app>. Para conectarlo a este repo:

1. Entra a <https://app.netlify.com> → *Add new site → Import an existing
   project*.
2. Autoriza GitHub y selecciona este repositorio.
3. Configuración de build:
   - **Build command:** _(vacío — sitio estático)_
   - **Publish directory:** `download`
4. *Deploy site*. Cada `git push` a `main` republicará automáticamente.

> ⚠️ Si usas **Netlify Forms** (newsletter, donación, voluntariado), configura
> `BREVO_API_KEY` y `BREVO_LIST_ID` en *Site settings → Environment
> variables* para sincronizar los suscriptores con Brevo/Sendinblue.

## 🛠️ Desarrollo local

```bash
# Servir el sitio localmente
cd download
python3 -m http.server 8080
# Abre http://localhost:8080
```

No requiere build step: HTML + CSS (Tailwind CDN) + JS vanilla.

## 🔐 Variables de entorno

Copia `.env.example` a `.env` y rellena tus tokens:

```bash
cp .env.example .env
```

- `NETLIFY_AUTH_TOKEN` — token de Netlify para deploy por API
- `NETLIFY_SITE_ID` — slug del sitio en Netlify

**El archivo `.env` está en `.gitignore` y nunca se commitea.**

## 📝 Licencia

© 2026 Fundación Chibuzú. Pura vida con conciencia ecológica.

El **código** de este repositorio se ofrece bajo licencia MIT. Las **fotografías**
en `download/photos/` son propiedad de la Fundación Chibuzú y no pueden
reutilizarse sin permiso.
