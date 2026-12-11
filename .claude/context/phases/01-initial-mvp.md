# Fase 01 — Implementación inicial del MVP

Estado inicial: pendiente.

Estado actual: completada. Desplegada en https://miguelalf12.me/lauragarcia-portfolio/ y verificada (ver «Resultados»).

## Contexto obligatorio

- Leer `CLAUDE.md` y `.claude/context/PORTFOLIO_SPEC_FINAL.md` completamente.
- Inspeccionar el repositorio, herramientas, skills y entorno disponibles.
- Respetar las convenciones persistentes y la especificación aprobada.

## Objetivo

Construir un portafolio demostrativo funcional para Laura García, diseñadora gráfica, que muestre cómo podría presentar sus proyectos y mejorar su búsqueda laboral mediante una presencia digital propia y un CV de ejemplo. No es su portafolio definitivo.

## Ejecución

1. Definir un plan breve y proceder con la implementación.
2. Inicializar el stack aprobado: Astro, TypeScript y CSS nativo.
3. Implementar la identidad visual, ilustraciones, secciones y diseño responsive especificados.
4. Intentar incorporar 3–4 proyectos reales de Behance según las condiciones de acceso, autorización y alternativas de la especificación. No dedicar más de ocho minutos a la extracción.
5. Generar un PDF de ejemplo descargable siguiendo buenas prácticas ATS; DOCX opcional.
6. Validar compilación, navegación, enlaces, imágenes, descarga del CV y diseño en escritorio y móvil.
7. Configurar GitHub Actions y desplegar en GitHub Pages si existen permisos y autorización para publicar el contenido.
8. Verificar el sitio desplegado y actualizar README con instalación, mantenimiento y despliegue.

## Restricciones

- Tiempo objetivo: aproximadamente 60 minutos.
- Código e identificadores en inglés; explicaciones al usuario en español.
- Trabajar autónomamente en decisiones menores; consultar cambios materiales de alcance, privacidad o permisos.
- No inventar proyectos, experiencia, habilidades ni datos personales. Identificar placeholders y contenido demostrativo.
- No eludir restricciones de acceso ni publicar recursos sin autorización.
- No incorporar backend, base de datos, servicios pagos ni funcionalidades futuras.
- No detenerse en la planificación; continuar hasta obtener una implementación funcional.
- Si el despliegue está bloqueado, entregar la implementación local validada y explicar el bloqueo.

## Entregables y cierre

- Sitio funcional y CV descargable.
- Repositorio y URL desplegada, cuando estén disponibles.
- Proyectos de Behance incorporados y alternativas utilizadas.
- Resultados reales de validación.
- Instrucciones de mantenimiento.
- Decisiones relevantes, limitaciones y pendientes.

Al terminar, actualizar el estado de esta fase y registrar brevemente los resultados y pendientes. No iniciar otra fase sin solicitud explícita.

## Resultados (2026-12-10)

### Entregado
- Sitio de una página en Astro 7.5 + TypeScript + CSS nativo: navbar, hero ilustrado, proyectos, sobre mí, CV, contacto y footer. Marcado como «Vista previa · Portafolio de ejemplo», con `noindex`.
- Ilustración SVG original (diseñadora, tableta, taza y perrito dormido), favicon y 4 composiciones abstractas para proyectos.
- 4 proyectos reales de Behance, con título y URL verificados en el navegador; las imágenes son placeholders porque falta autorización (D-009).
- CV de ejemplo en PDF, en español e inglés, de una página, generado con `npm run cv` (D-010).
- Configuración portable: `SITE_URL`, `BASE_PATH` y `PUBLIC_ALLOW_INDEX` (D-003). Workflow de GitHub Pages en `.github/workflows/deploy.yml`.
- README con comandos, edición de contenido, paleta, estado del contenido, despliegue y migración.

### Validación realizada
- `npm run check`: 0 errores y 0 advertencias. `npm run build`: correcto.
- Build con `BASE_PATH=/lauragarcia-portfolio`: todas las rutas de assets y PDFs incluyen la subruta; los 7 assets responden 200 con el content-type correcto.
- Navegador a 1440px y a 375px (emulación móvil): sin scroll horizontal; las anclas `#home`, `#work`, `#about`, `#cv` y `#contact` existen; todas las imágenes tienen `alt`; `lang="es"`; `robots: noindex, nofollow`.
- PDFs: 1 página cada uno; texto extraído con pypdf, completo y en orden correcto.

### Despliegue
- Repositorio público: https://github.com/MiguelALF12/lauragarcia-portfolio. Pages está configurado con «GitHub Actions» y `SITE_URL=https://miguelalf12.me` (D-011).
- URL: https://miguelalf12.me/lauragarcia-portfolio/. Los workflows terminaron con éxito y sin avisos después de actualizar las actions.
- Verificación en el sitio publicado (emulación móvil a 375px):
  - Sin scroll horizontal.
  - 9 assets responden 200, incluidos CSS, SVGs, favicon y ambos PDFs.
  - Todas las anclas tienen destino.
  - Los enlaces externos llevan `noopener noreferrer`.
  - Manrope y DM Sans se cargan.
  - La URL canónica tiene barra final y hay `noindex`.
- El PDF descargado del sitio publicado ocupa 1 página y contiene la URL real del portafolio.

### Revisión responsive
- Probado a 320, 375, 768, 1440 y 1920px. Se corrigieron:
  - El enlace «Sobre mí» que se partía en el navbar.
  - Áreas táctiles menores de 44px.
  - El hero apilado en tablet.
  - El espacio doble entre el hero y los proyectos.
  - El apilado de las secciones Sobre mí y CV en tablet.
  - Los radios de esquina en móvil.

### Ajustes posteriores (2026-12-10)
- Vista previa de los dos PDFs en la sección CV, con enlaces «Ver PDF» y «Descargar» por idioma (D-013).
- Botones del mismo ancho dentro de cada grupo y a ancho completo en móvil (D-013).
- Rosa profundo `#9E4F62` como color primario; el púrpura queda como acento (D-012).
- Portadas reales de Behance, con autorización de Laura (D-012).

### Refinamiento antes de presentar a Laura (2026-12-10, D-014)
- Hero sin el párrafo descriptivo: los proyectos aparecen antes, a 747px en móvil (antes, a unos 1000px).
- CV simplificado: título, una frase, vistas previas, «Ver PDF» y «Descargar» por idioma, y una nota de ejemplo.
- «Sobre mí» con presentación editorial y sin la nota de edición.
- Contacto con el título «Sigue mi trabajo» y un botón al perfil de Behance.
- Avisos de demo solo en el badge del hero y en una línea del footer.
- Validado: `npm run check` sin errores, build correcto, sin scroll horizontal a 320, 375, 768 y 1440px, áreas táctiles de al menos 44px, 11 assets con respuesta 200 y todas las anclas con destino.

### Pendientes
- Portadas en alta resolución, si Laura aporta los originales (hoy son las miniaturas de 808 px de Behance).
- Datos reales de Laura: bio, LinkedIn y correo (opcionales), y contenido del CV.
- DOCX del CV (opcional, no implementado).
- URL en la raíz (subdominio, Cloudflare/Netlify o dominio de Laura): pospuesta por decisión del propietario (D-011).
- `npm audit` reporta vulnerabilidades moderadas en dependencias transitivas; revisar al actualizar Astro.
