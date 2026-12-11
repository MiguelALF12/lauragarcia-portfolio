# Laura García — Soft Creative
## Brief creativo y técnico · MVP demostrativo · v1.1 final

### 1. Objetivo
Construir y desplegar en menos de una hora una muestra de la futura presencia profesional de Laura García, diseñadora gráfica. Debe permitir visualizar cómo compartir su trabajo, presentar su perfil y descargar un CV de ejemplo compatible con ATS. No es su identidad definitiva ni una candidatura lista para enviar. Laura podrá decidir si quiere continuar y personalizarla.

### 2. Dirección artística
Marca personal creativa, minimalismo lo-fi, cálida y profesional. Evitar estética SaaS, exceso de tarjetas, gradientes, sombras fuertes y animaciones invasivas. El trabajo gráfico debe ser protagonista.

| Token | HEX | Uso |
|---|---|---|
| background | #FAF7F8 | Fondo general |
| surface | #FFFFFF | Superficies y galería |
| rose | #D5A3AE | Palo de rosa, formas decorativas |
| purple | #B9A5DB | Púrpura pastel, ilustración |
| blue | #C6E0F2 | Azul bebé, acentos |
| gray | #E6E4E9 | Separadores y superficies |
| ink | #302B38 | Texto principal |
| muted | #625D6B | Texto secundario |
| action | #59416F | Botones con texto blanco |

Tipografía: Manrope (títulos, 600–800), DM Sans (cuerpo, 400–500), fallback system sans-serif. Hero 64–80px desktop, 40–48px móvil; títulos de sección 32–40px; cuerpo 16–18px. Ancho máximo 1120px, márgenes 24px desktop/20px móvil, espaciado entre secciones 80px desktop/48px móvil. Bordes suaves 16–24px; botones tipo píldora. Formas orgánicas asimétricas, estrellas de cuatro puntas y trazos finos, con moderación. No usar emojis como decoración.

Ilustración principal: escena lo-fi plana, una diseñadora genérica en su escritorio con tableta, lápiz, una taza y un perrito dormido a su lado. Sin pretender representar fielmente a Laura. Contornos suaves, colores de la paleta, composición orgánica, sin texto incrustado. SVG local sencillo si no hay recurso autorizado disponible. Perrito como detalle secundario, no mascota corporativa. No usar imágenes de terceros sin permiso ni atribuir trabajos ficticios a Laura.

### 3. Estructura y contenido
Una sola página, español, navegación por anclas. Mostrar una nota discreta «Vista previa · Portafolio de ejemplo» en el encabezado o hero. El sitio público no debe contener datos personales de contacto sin autorización. Mantener noindex durante el demo (no es una medida de privacidad).

**Navbar:** wordmark tipográfico `laura.` (provisional), Proyectos, Sobre mí, CV. En móvil permitir enlaces compactos o menú accesible sencillo.

**Hero (#home):** dos columnas 55/45, texto a izquierda e ilustración a derecha; apilar en móvil. Eyebrow «DISEÑO GRÁFICO · PORTAFOLIO». H1 «Hola, soy Laura García.» Subtítulo «Ideas que toman forma.» Texto «Un espacio para compartir proyectos, explorar ideas y conectar a través del diseño.» CTA principal «Ver proyectos» → #work; secundario «Ver CV de ejemplo» → #cv. No afirmar experiencia o disponibilidad laboral sin confirmar.

**Proyectos (#work):** título «Una mirada a mi trabajo», galería de 3–4 proyectos, dos columnas en desktop y una en móvil. Imágenes 4:3, títulos y categoría debajo, sin descripciones extensas. Fuente de referencia: https://www.behance.net/llgarcia8363/projects . Si se obtienen proyectos reales y hay permiso de uso, incluir título, imagen y URL exactos. Si no, utilizar composiciones SVG abstractas locales etiquetadas «Ejemplo de presentación», sin fingir autoría ni inventar enlaces. Añadir «Explorar Behance» al perfil real. Cada proyecto real enlaza a Behance; no crear páginas de casos de estudio en este MVP.

### 3.1. Obtención de proyectos reales de Behance (prioridad alta)
- Abrir el perfil https://www.behance.net/llgarcia8363/projects y seleccionar hasta cuatro proyectos reales con portadas visualmente representativas. Preferir variedad de disciplinas cuando sea verificable.
- Intentar primero la lectura normal de la página pública, sus enlaces y metadatos accesibles. Consultar las páginas individuales para verificar título, URL, portada y categoría. No asumir que existe una API pública disponible ni eludir bloqueos, autenticación o restricciones de acceso.
- Si hay autorización para reutilizar las imágenes, guardar las portadas localmente en `public/images/projects/`, optimizadas a WebP (aproximadamente 1200 px de ancho máximo, sin deformarlas). Conservar la URL de origen y atribución en los datos y README. No depender de hotlinks ni iframes para la galería principal.
- Si la extracción automática falla, intentar consulta manual mediante navegador disponible o códigos oficiales de integración cuando proceda. Si no hay acceso o permiso de reproducción, usar enlaces verificables con composiciones abstractas propias etiquetadas como ejemplo; si tampoco se verifican proyectos individuales, enlazar únicamente al perfil general. Nunca inventar títulos, categorías, imágenes atribuidas o URLs.
- Limitar la investigación a 8 minutos dentro del presupuesto total. Continuar con el MVP aunque no se obtengan todos los proyectos. Documentar qué se obtuvo y qué queda pendiente.
- Cada tarjeta real debe enlazar al proyecto original; enlaces externos con `rel="noopener noreferrer"` si abren una pestaña nueva. Usar alt descriptivo, dimensiones explícitas y carga diferida fuera del hero.

**Sobre mí (#about):** fondo lavanda muy suave, composición editorial breve. Título «Diseño con intención». Texto provisional: «Este espacio reúne mi trabajo y mi manera de explorar la comunicación visual a través del diseño gráfico.» No inventar años de experiencia, clientes, software dominado o especialidades. Mostrar una nota de edición si falta información. No es necesario incluir fotografía.

**CV (#cv):** sección claramente visible con fondo rosa muy suave, pequeña representación gráfica de una hoja A4, título «Mi perfil profesional, en un solo lugar». Explicar «Una muestra de cómo presentar la experiencia y las habilidades en un formato claro, fácil de leer y pensado para procesos de selección». Botones «Descargar CV de ejemplo (PDF)» y, si está disponible, «Descargar versión editable (DOCX)». Incluir texto breve: una columna, texto seleccionable, palabras clave relevantes y enlace al portafolio. Indicar expresamente que es una plantilla, no una hoja de vida real ni garantía de superar ATS.

**Contacto (#contact):** título «Conectemos». Enlace real a Behance. LinkedIn y correo únicamente si se confirman; omitir enlaces vacíos. Footer «Laura García · Portafolio de ejemplo». No formularios ni backend.

### 4. CV descargable
Crear un PDF A4 de una página, texto real seleccionable, una columna, márgenes 16–20 mm, fuente Arial/Helvetica o equivalente, cuerpo 10–11 pt, negro/gris oscuro, sin foto, iconos, tablas, barras de habilidades, columnas ni gráficos. Generar también DOCX si no retrasa el MVP. Los campos deben estar en el cuerpo, no en encabezados/pies de página del documento. Nombre de archivo `laura-garcia-cv-ejemplo.pdf`.

Contenido base (todos los datos no confirmados se dejan como campos editables):

LAURA GARCÍA
Diseñadora gráfica
[Ciudad] | [Correo profesional] | [Teléfono]
Portafolio: [URL del portafolio] | Behance: https://www.behance.net/llgarcia8363/projects

PERFIL PROFESIONAL
[2–3 líneas sobre experiencia, especialización, fortalezas y aportes relevantes para la vacante.]

EXPERIENCIA PROFESIONAL
[Cargo] — [Empresa] | [Mes/año – Mes/año]
• [Acción realizada + entregable + propósito o resultado verificable.]
• [Colaboración, alcance o contribución concreta.]

PROYECTOS DESTACADOS
[Proyecto] — [Rol, objetivo, entregables y enlace.]

HABILIDADES TÉCNICAS
[Disciplinas de diseño y herramientas realmente dominadas.]

EDUCACIÓN
[Título] — [Institución] | [Año]

IDIOMAS Y CERTIFICACIONES
[Información verificable, si aplica.]

Incluir en la sección web del CV un ejemplo genérico de redacción: «Diseñé [entregable] para [objetivo], utilizando [herramienta], con [resultado verificable]». Recomendar adaptar el CV a cada oferta y no inventar métricas. Identificar el documento como «CV DE EJEMPLO — completar antes de enviar». No inventar credenciales, logros, métricas o competencias. Adaptar palabras clave a cada vacante, respetar el formato de archivo solicitado y comprobar que el texto del PDF se puede copiar en orden. Ningún formato garantiza pasar ATS.

### 5. Stack y arquitectura
Astro estático + TypeScript + CSS nativo. Sin React, Tailwind, CMS, base de datos, autenticación, servicios pagos ni backend. Usar SVG local y WebP para imágenes autorizadas. JavaScript mínimo; navegación por anclas nativa. CSS centralizado mediante custom properties. Transiciones de 150–250ms, respetar prefers-reduced-motion.

```text
laura-portfolio/
  .github/workflows/deploy.yml
  public/
    images/hero.svg
    images/projects/
    documents/laura-garcia-cv-ejemplo.pdf
    favicon.svg
  src/
    components/{Navbar,Hero,Projects,About,Resume,Footer}.astro
    data/portfolio.ts
    layouts/Layout.astro
    pages/index.astro
    styles/global.css
  astro.config.mjs
  package.json
  README.md
```

Centralizar textos, enlaces y proyectos en portfolio.ts. Modelo: name, role, tagline, bio, isDemo, links (behance obligatorio, linkedin/email opcionales), resume (pdf, docx opcional), projects (title, category opcional, image, alt, url opcional, isPlaceholder, sourceUrl opcional). No renderizar enlaces sin destino. Para recursos públicos utilizar import.meta.env.BASE_URL y evitar rutas absolutas que fallen en GitHub Pages de proyecto.

### 6. Despliegue
GitHub Pages con GitHub Actions, usando repositorio y cuenta autorizados por Miguel. Configurar site y base según URL real; para repositorio de proyecto base /nombre-repo/, para sitio de usuario o dominio raíz base /. Usar workflow oficial de Astro para Pages: https://docs.astro.build/en/guides/deploy/github/ . Ejecutar npm install, npm run build, verificar dist y probar localmente. Habilitar Pages mediante Actions, desplegar y comprobar URL real. No comprar dominio ni publicar datos privados sin autorización. Si faltan permisos, entregar build y pasos pendientes, sin afirmar que se desplegó.

### 7. Criterios de aceptación
- Una página funcional, atractiva, sin scroll horizontal a 375px y correcta a 1440px.
- Hero ilustrado, galería, perfil, CV y contacto visibles; navegación funcional.
- PDF de ejemplo descargable y texto seleccionable; DOCX opcional.
- Todos los enlaces reales funcionan; sin botones muertos ni datos inventados.
- Contraste legible, foco visible, alt en imágenes y navegación por teclado.
- Imágenes optimizadas, sin dependencias innecesarias; build exitoso.
- README con URL, comandos, edición de datos y paleta, estado de contenido y pasos de despliegue.
- Demo identificado como tal, noindex hasta aprobación; no confundirlo con sitio profesional definitivo.

### 8. Timebox de implementación
0–5 min: inicialización y configuración. 5–13: consulta de Behance. 13–28: sistema visual, hero y navbar. 28–38: galería, perfil, CV y footer. 38–48: PDF, responsive y accesibilidad. 48–60: build, deploy y pruebas. Si falta tiempo, omitir DOCX, animaciones y recursos adicionales antes de sacrificar la descarga PDF o el diseño base. El tiempo depende de permisos y disponibilidad de recursos.

### 9. Evolución futura (fuera del MVP)
Primero: Laura define identidad, selecciona proyectos reales y completa CV. Después: dominio propio, LinkedIn coherente con la marca, casos de estudio, versión en inglés y otras redes. Más adelante: seguimiento de vacantes, adaptación de CV a ofertas, borradores de mensajes y automatización asistida de postulaciones con revisión y aprobación humana, respetando privacidad y reglas de plataformas. No implementar ni mostrar funcionalidades ficticias en el demo.

### 10. Entrega del agente desarrollador
Entregar URL desplegada si fue posible, repositorio, instrucciones breves para editar y lista de pendientes reales. Priorizar la experiencia visual y el CV descargable. No ampliar alcance ni esperar confirmaciones de contenido para crear placeholders honestos. La página es una invitación a explorar posibilidades, no una obligación para Laura.

### 11. Instrucciones operativas finales
Trabajar de forma autónoma dentro del alcance. No solicitar decisiones estéticas ya resueltas en este brief. No adquirir servicios, publicar recursos sin autorización ni modificar repositorios ajenos. Confirmar permisos de publicación si no están disponibles; un sitio noindex sigue siendo público. Si el despliegue no está autorizado, entregar el proyecto compilado y las instrucciones. Verificar en la URL final las imágenes, anclas, enlaces y descarga del PDF, además de la visualización móvil. Usar la URL efectiva del demo en el CV cuando esté disponible. No mostrar botones de futuras funcionalidades. Entregar un resumen de proyectos reales incorporados, fuentes, placeholders y limitaciones.
