# Laura García · Portafolio de ejemplo

Demo de un portafolio para Laura García, diseñadora gráfica: proyectos seleccionados, perfil, CV de ejemplo descargable y contacto. Es un punto de partida para que Laura lo personalice, no su sitio definitivo. El sitio se publica con `noindex` hasta que se apruebe su indexación.

- **URL publicada:** https://miguelalf12.me/lauragarcia-portfolio/ (GitHub Pages; el dominio viene del sitio de usuario de la cuenta, ver D-011).
- **Repositorio:** https://github.com/MiguelALF12/lauragarcia-portfolio
- **Stack:** Astro (salida estática), TypeScript y CSS nativo. Sin backend ni servicios de pago.

## Requisitos

- Node.js 24 (versión fijada en `.nvmrc`). Con nvm: `nvm use`.
- npm (el lockfile es `package-lock.json`).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias. |
| `npm run dev` | Servidor local en `http://localhost:4321`. |
| `npm run check` | Revisa tipos y plantillas de Astro. |
| `npm run build` | Genera el sitio estático en `dist/`. |
| `npm run preview` | Sirve `dist/` localmente. |
| `npm run cv` | Regenera los PDF del CV en `public/cv/`. |

## Editar contenido

Todo el texto visible está en archivos de contenido, separado del código:

- `src/data/portfolio.ts`: nombre, bio, enlaces, proyectos y textos de cada sección.
  - `links.linkedin` y `links.email` son opcionales: solo se muestran si tienen valor.
  - Cada proyecto tiene `title`, `image`, `alt`, `url` e `isPlaceholder`. Con `isPlaceholder: true` la tarjeta muestra la etiqueta «Ejemplo de presentación».
- `src/data/cv.ts`: contenido del CV en español (`es`) e inglés (`en`).

### Usar las portadas reales de Behance

Hoy las tarjetas usan composiciones SVG originales, porque las portadas de Behance son «All Rights Reserved». Si Laura autoriza su uso:

1. Guarda cada portada en `public/images/projects/` como WebP de unos 1200 px de ancho. Por ejemplo: `cwebp -q 82 -resize 1200 0 portada.png -o public/images/projects/santo-bambu.webp`.
2. En `src/data/portfolio.ts`, cambia `image` por la nueva ruta, actualiza `alt` con una descripción real y pon `isPlaceholder: false`.

### Regenerar el CV

```sh
CV_PORTFOLIO_URL=https://miguelalf12.me/lauragarcia-portfolio/ npm run cv
```

Sin `CV_PORTFOLIO_URL`, el PDF muestra `[URL del portafolio]`. Los PDF se versionan en git, así que hay que commitearlos junto con cualquier cambio en `src/data/cv.ts`. El CV es una plantilla de ejemplo: ningún formato garantiza superar un filtro ATS.

## Paleta y tipografía

Los tokens están en `src/styles/global.css`.

| Token | HEX | Uso |
|---|---|---|
| background | `#FAF7F8` | Fondo general |
| surface | `#FFFFFF` | Superficies |
| rose | `#D5A3AE` | Palo de rosa, formas |
| purple | `#B9A5DB` | Púrpura pastel |
| blue | `#C6E0F2` | Azul bebé |
| gray | `#E6E4E9` | Separadores |
| ink | `#302B38` | Texto principal |
| muted | `#625D6B` | Texto secundario |
| action | `#59416F` | Botones |

Las fuentes son Manrope (títulos) y DM Sans (cuerpo), servidas localmente con Fontsource.

## Estado del contenido

| Elemento | Estado |
|---|---|
| Proyectos | 4 títulos y enlaces reales verificados en Behance el 2026-12-10. Las imágenes son placeholders originales. |
| Bio | Texto provisional del brief, con nota de edición. |
| Contacto | Solo Behance. LinkedIn y correo, pendientes de confirmar. |
| CV | Plantilla con campos entre corchetes, en español e inglés. |
| Ilustración del hero | SVG original genérico; no representa a Laura. |

Proyectos enlazados (autoría: Laura García, Behance):

- [Branding Santo Bambú](https://www.behance.net/gallery/254807407/Branding-Santo-Bambu)
- [Omnia Branding](https://www.behance.net/gallery/246036873/Omnia-Branding)
- [Creación de Logo 5TO ELEMENTO](https://www.behance.net/gallery/245484631/Creacion-de-Logo-5TO-ELEMENTO)
- [Piezas Para Redes Sociales](https://www.behance.net/gallery/123405395/Piezas-Para-Redes-Sociales)

## Despliegue

El workflow `.github/workflows/deploy.yml` compila y publica en GitHub Pages en cada push a `main`.

1. Crea el repositorio en GitHub y súbelo: `git remote add origin <url>` y `git push -u origin main`.
2. En GitHub, ve a **Settings → Pages → Source** y elige **GitHub Actions**.
3. El workflow calcula solo `SITE_URL` (`https://<owner>.github.io`) y `BASE_PATH` (`/<repo>`). En este repo, `SITE_URL` está definido como variable con el valor `https://miguelalf12.me`, porque la cuenta usa ese dominio.
4. Para subir cambios al workflow, el token de `gh` necesita el scope `workflow`: `gh auth refresh -h github.com -s workflow`.

Ten en cuenta que GitHub Pages es público aunque el sitio tenga `noindex`: `noindex` no es control de acceso.

### Variables de configuración

| Variable | Por defecto | Uso |
|---|---|---|
| `SITE_URL` | `https://<owner>.github.io` | Origen del sitio. |
| `BASE_PATH` | `/<repo>` en CI, `/` en local | Subruta. Usa `/` con dominio propio. |
| `PUBLIC_ALLOW_INDEX` | `false` | Pon `true` solo cuando se apruebe la indexación. |

En GitHub se definen como variables del repositorio (**Settings → Secrets and variables → Actions → Variables**). Hay un ejemplo en `.env.example`.

### Migrar a otra plataforma o a un dominio propio

1. Conecta el repositorio en Cloudflare Pages, Netlify o Vercel.
2. Configura el build con `npm run build`, la salida en `dist` y Node 24.
3. Define las variables `BASE_PATH=/` y `SITE_URL=https://<tu-dominio>`.
4. Agrega el dominio en la plataforma y crea los registros DNS que indique.
5. Desactiva GitHub Pages o deja una redirección.

## Limitaciones conocidas

- Las portadas reales de Behance no se usan sin la autorización de Laura.
- No hay versión DOCX del CV; es opcional en el brief.
- El sitio no tiene versiones por idioma: los visitantes lo traducen con su navegador. El CV sí tiene una versión por idioma.

## Documentación del proyecto

- `CLAUDE.md`: instrucciones del proyecto.
- `.claude/context/PORTFOLIO_SPEC_FINAL.md`: brief aprobado.
- `.claude/context/DECISIONS.md`: registro de decisiones.
- `.claude/context/phases/`: fases de desarrollo.
