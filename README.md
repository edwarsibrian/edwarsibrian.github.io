# Portfolio · Edwar Morales

Personal site of Edwar Morales, Senior Software Engineer (C#/.NET · Node.js/TypeScript · React).

🔗 **https://edwar.sibrian.co**

## Technical details
- Plain HTML + CSS + JavaScript, no frameworks or dependencies
- Bilingual (EN/ES) with automatic dark mode
- Hosted on **Azure Static Web Apps** (Free plan) with a custom domain and managed SSL
- Continuous deployment with **GitHub Actions**: every merge to `main` publishes automatically; each pull request gets a preview environment
- Security headers (CSP, `X-Frame-Options`, etc.) and cache rules defined in `site/staticwebapp.config.json`
- Infrastructure described as code with **Bicep**
- Quality checks on every pull request: HTML validation, config JSON, broken local references and Bicep compilation. `main` is protected by a branch ruleset that requires them to pass

## Structure
```
.
├── site/                          # published content (Azure app_location)
│   ├── index.html
│   ├── 404.html
│   ├── staticwebapp.config.json   # security headers, caching, 404 page
│   ├── css/style.css
│   ├── js/script.js
│   └── img/
├── infra/main.bicep               # Azure Static Web Apps infrastructure
├── scripts/check-local-refs.py    # broken-reference check used in CI
├── .github/workflows/             # Azure deployment + quality checks
├── .htmlvalidate.json
└── .editorconfig
```

## Run locally
Open `site/index.html` in your browser.

---

# Portafolio · Edwar Morales

Sitio personal de Edwar Morales, Senior Software Engineer (C#/.NET · Node.js/TypeScript · React).

🔗 **https://edwar.sibrian.co**

## Detalles técnicos
- HTML + CSS + JavaScript sin frameworks ni dependencias
- Bilingüe (ES/EN) con modo oscuro automático
- Alojado en **Azure Static Web Apps** (plan Free), con dominio propio y SSL administrado
- Despliegue continuo con **GitHub Actions**: cada merge a `main` publica automáticamente y cada pull request tiene su entorno de vista previa
- Cabeceras de seguridad (CSP, `X-Frame-Options`, etc.) y reglas de caché definidas en `site/staticwebapp.config.json`
- Infraestructura descrita como código con **Bicep**
- Validaciones en cada pull request: HTML, JSON de configuración, referencias locales rotas y compilación de Bicep. `main` está protegida con un ruleset que exige que pasen

## Estructura
```
.
├── site/                          # contenido publicado (app_location de Azure)
│   ├── index.html
│   ├── 404.html
│   ├── staticwebapp.config.json   # cabeceras de seguridad, caché, página 404
│   ├── css/style.css
│   ├── js/script.js
│   └── img/
├── infra/main.bicep               # infraestructura de Azure Static Web Apps
├── scripts/check-local-refs.py    # verificación de referencias rotas en CI
├── .github/workflows/             # despliegue en Azure + validaciones
├── .htmlvalidate.json
└── .editorconfig
```

## Ejecutar localmente
Abre `site/index.html` en tu navegador.