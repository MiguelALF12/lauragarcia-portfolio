// Canonical editable content for the portfolio page.
// User-facing text is in Spanish (D-004, D-005). Do not invent credentials,
// experience, metrics or contact details: leave unconfirmed fields undefined.

export interface Project {
  title: string;
  /** Optional discipline label. Only set when confirmed. */
  category?: string;
  /** Path relative to `public/`, resolved with BASE_URL at render time. */
  image: string;
  alt: string;
  /** Link to the original project. Omit if not verified. */
  url?: string;
  /** True when the image is an original placeholder, not the real cover. */
  isPlaceholder: boolean;
  /** Where title and URL were verified. */
  sourceUrl?: string;
}

export interface ResumeFile {
  label: string;
  /** Path relative to `public/`. */
  href: string;
  /** BCP 47 language tag of the document. */
  lang: string;
}

export interface Portfolio {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  isDemo: boolean;
  links: {
    behance: string;
    linkedin?: string;
    email?: string;
  };
  resume: {
    pdf: ResumeFile[];
    docx?: ResumeFile[];
  };
  projects: Project[];
}

const BEHANCE_PROFILE = 'https://www.behance.net/llgarcia8363/projects';

export const portfolio: Portfolio = {
  name: 'Laura García',
  role: 'Diseñadora gráfica',
  tagline: 'Ideas que toman forma.',
  bio: 'Este espacio reúne mi trabajo y mi manera de explorar la comunicación visual a través del diseño gráfico.',
  isDemo: true,
  links: {
    behance: BEHANCE_PROFILE,
    // linkedin and email: add only once Laura confirms them.
  },
  resume: {
    pdf: [
      { label: 'Descargar CV de ejemplo (PDF)', href: 'cv/laura-garcia-cv-ejemplo-es.pdf', lang: 'es' },
      { label: 'Versión en inglés (PDF)', href: 'cv/laura-garcia-cv-ejemplo-en.pdf', lang: 'en' },
    ],
  },
  // Titles and URLs verified on Behance on 2026-12-10. Covers are
  // "All Rights Reserved", so images are original abstract placeholders
  // until Laura authorizes reuse of the real covers.
  projects: [
    {
      title: 'Branding Santo Bambú',
      image: 'images/projects/placeholder-1.svg',
      alt: 'Composición abstracta de ejemplo con formas orgánicas en rosa y azul',
      url: 'https://www.behance.net/gallery/254807407/Branding-Santo-Bambu',
      isPlaceholder: true,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Omnia Branding',
      image: 'images/projects/placeholder-2.svg',
      alt: 'Composición abstracta de ejemplo con círculos y una estrella en púrpura',
      url: 'https://www.behance.net/gallery/246036873/Omnia-Branding',
      isPlaceholder: true,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Creación de Logo 5TO ELEMENTO',
      image: 'images/projects/placeholder-3.svg',
      alt: 'Composición abstracta de ejemplo con arcos y trazos finos en azul y gris',
      url: 'https://www.behance.net/gallery/245484631/Creacion-de-Logo-5TO-ELEMENTO',
      isPlaceholder: true,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Piezas Para Redes Sociales',
      image: 'images/projects/placeholder-4.svg',
      alt: 'Composición abstracta de ejemplo con tarjetas superpuestas en tonos pastel',
      url: 'https://www.behance.net/gallery/123405395/Piezas-Para-Redes-Sociales',
      isPlaceholder: true,
      sourceUrl: BEHANCE_PROFILE,
    },
  ],
};

/** Resolve a `public/` path against Astro's configured base URL (D-003). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

/** Section copy for the single Spanish page. */
export const copy = {
  meta: {
    title: 'Laura García · Diseño gráfico · Vista previa',
    description: 'Portafolio de ejemplo de Laura García, diseñadora gráfica: proyectos seleccionados y un CV de ejemplo descargable.',
  },
  previewNote: 'Vista previa · Portafolio de ejemplo',
  nav: {
    wordmark: 'laura.',
    items: [
      { href: '#work', label: 'Proyectos' },
      { href: '#about', label: 'Sobre mí' },
      { href: '#cv', label: 'CV' },
    ],
  },
  hero: {
    eyebrow: 'Diseño gráfico · Portafolio',
    title: 'Hola, soy Laura García.',
    subtitle: 'Ideas que toman forma.',
    text: 'Un espacio para compartir proyectos, explorar ideas y conectar a través del diseño.',
    primaryCta: { href: '#work', label: 'Ver proyectos' },
    secondaryCta: { href: '#cv', label: 'Ver CV de ejemplo' },
    illustrationAlt: 'Ilustración de una diseñadora en su escritorio dibujando en una tableta, con una taza y un perrito dormido a su lado',
  },
  work: {
    title: 'Una mirada a mi trabajo',
    placeholderBadge: 'Ejemplo de presentación',
    placeholderNote: 'Los títulos y enlaces son proyectos reales de Laura en Behance. Las imágenes son composiciones de ejemplo hasta que se autorice usar las portadas originales.',
    viewLabel: 'Ver en Behance',
    behanceCta: 'Explorar Behance',
  },
  about: {
    title: 'Diseño con intención',
    editNote: 'Texto provisional: Laura completará aquí su enfoque, disciplinas y herramientas.',
  },
  cv: {
    title: 'Mi perfil profesional, en un solo lugar',
    intro: 'Una muestra de cómo presentar la experiencia y las habilidades en un formato claro, fácil de leer y pensado para procesos de selección.',
    features: [
      'Una sola columna y texto seleccionable.',
      'Palabras clave relevantes para cada vacante.',
      'Enlace al portafolio y a Behance.',
    ],
    exampleLabel: 'Ejemplo de redacción',
    example: 'Diseñé [entregable] para [objetivo], utilizando [herramienta], con [resultado verificable].',
    advice: 'Adapta el CV a cada oferta y no incluyas métricas que no puedas respaldar.',
    disclaimer: 'Es una plantilla de ejemplo, no una hoja de vida real. Ningún formato garantiza superar un filtro ATS.',
  },
  contact: {
    title: 'Conectemos',
    text: 'Puedes ver más de mi trabajo en Behance.',
    behanceLabel: 'Behance',
  },
  footer: 'Laura García · Portafolio de ejemplo',
};
