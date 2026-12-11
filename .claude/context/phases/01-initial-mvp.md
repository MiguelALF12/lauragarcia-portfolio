# Fase 01 — Implementación inicial del MVP

Estado inicial: pendiente.

Estado actual: implementación local completa y validada; despliegue bloqueado (ver «Resultados»).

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

### Bloqueos
- Despliegue: el token de `gh` en este equipo es inválido y no hay remoto configurado. Para desplegar hacen falta `gh auth login`, aprobar la creación del repositorio público y activar Pages con «GitHub Actions».

### Pendientes
- Desplegar y verificar la URL real; después regenerar el CV con `CV_PORTFOLIO_URL` y actualizar la URL en el README.
- Autorización de Laura para usar las portadas reales de Behance.
- Datos reales de Laura: bio, LinkedIn y correo (opcionales), y contenido del CV.
- DOCX del CV (opcional, no implementado).
- `npm audit` reporta vulnerabilidades moderadas en dependencias transitivas; revisar al actualizar Astro.
