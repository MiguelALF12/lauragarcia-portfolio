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
  /** Language name shown to visitors, e.g. "Español". */
  label: string;
  /** Path relative to `public/`. */
  href: string;
  /** BCP 47 language tag of the document. */
  lang: string;
  /** First-page preview image, path relative to `public/`. */
  preview?: string;
  previewAlt?: string;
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
      {
        label: 'Español',
        href: 'cv/laura-garcia-cv-ejemplo-es.pdf',
        lang: 'es',
        preview: 'cv/previews/laura-garcia-cv-ejemplo-es.webp',
        previewAlt: 'Vista previa del CV de ejemplo en español: una página, una columna, con campos entre corchetes para completar',
      },
      {
        label: 'English',
        href: 'cv/laura-garcia-cv-ejemplo-en.pdf',
        lang: 'en',
        preview: 'cv/previews/laura-garcia-cv-ejemplo-en.webp',
        previewAlt: 'Vista previa del CV de ejemplo en inglés: una página, una columna, con campos entre corchetes para completar',
      },
    ],
  },
  // Titles, URLs and covers from Laura's Behance profile, verified on
  // 2026-12-10. Laura authorized reusing the covers in this portfolio (D-012).
  projects: [
    {
      title: 'Branding Santo Bambú',
      image: 'images/projects/santo-bambu.webp',
      alt: 'Logotipo de Santo Bambú, salón de eventos y hotel, sobre la fotografía de una piscina rodeada de selva',
      url: 'https://www.behance.net/gallery/254807407/Branding-Santo-Bambu',
      isPlaceholder: false,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Omnia Branding',
      image: 'images/projects/omnia.webp',
      alt: 'Logotipo de Omnia Yoga Studio sobre la fotografía de una mujer meditando',
      url: 'https://www.behance.net/gallery/246036873/Omnia-Branding',
      isPlaceholder: false,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Creación de Logo 5TO ELEMENTO',
      image: 'images/projects/5to-elemento.webp',
      alt: 'Logotipo de 5to Elemento con palmeras dentro de un marcador de ubicación, junto a una cascada en la selva',
      url: 'https://www.behance.net/gallery/245484631/Creacion-de-Logo-5TO-ELEMENTO',
      isPlaceholder: false,
      sourceUrl: BEHANCE_PROFILE,
    },
    {
      title: 'Piezas Para Redes Sociales',
      image: 'images/projects/redes-sociales.webp',
      alt: 'Portada amarilla con el texto «Redes sociales» y emojis sobre papel arrugado',
      url: 'https://www.behance.net/gallery/123405395/Piezas-Para-Redes-Sociales',
      isPlaceholder: false,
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
    primaryCta: { href: '#work', label: 'Ver proyectos' },
    secondaryCta: { href: '#cv', label: 'CV de ejemplo' },
    illustrationAlt: 'Ilustración de una diseñadora en su escritorio dibujando en una tableta, con una taza y un perrito dormido a su lado',
  },
  work: {
    title: 'Una mirada a mi trabajo',
    placeholderBadge: 'Ejemplo de presentación',
    placeholderNote: 'Los títulos y enlaces son proyectos reales de Laura en Behance. Las imágenes son composiciones de ejemplo hasta que se autorice usar las portadas originales.',
    viewLabel: 'Ver en Behance',
    behanceCta: 'Ver todo en Behance',
  },
  about: {
    eyebrow: 'Sobre mí',
    title: 'Diseño con intención',
  },
  cv: {
    title: 'CV de ejemplo',
    intro: 'Una plantilla de una página, en español e inglés, lista para completar.',
    viewLabel: 'Ver PDF',
    downloadLabel: 'Descargar',
    disclaimer: 'Documento de ejemplo: no es la hoja de vida definitiva de Laura.',
  },
  contact: {
    title: 'Sigue mi trabajo',
    text: 'Encuentra más proyectos en mi perfil de Behance.',
    behanceLabel: 'Ver perfil en Behance',
  },
  footer: 'Laura García · Portafolio de ejemplo',
  footerNote: 'Vista previa: textos, CV y contacto pendientes de personalizar.',
};
