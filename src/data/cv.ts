// Per-locale content for the sample CV PDFs (D-005, D-007).
// Unconfirmed data stays as bracketed fields for Laura to complete.
// Keep this file free of non-erasable TypeScript (no enums): Node runs it
// directly from scripts/build-cv.mjs.

export interface CvSection {
  heading: string;
  /** Plain lines. Lines starting with "• " render as bullets. */
  lines: string[];
}

export interface CvContent {
  lang: string;
  fileName: string;
  docTitle: string;
  notice: string;
  name: string;
  role: string;
  contact: string;
  portfolioLabel: string;
  portfolioPlaceholder: string;
  behanceLabel: string;
  sections: CvSection[];
}

const BEHANCE = 'https://www.behance.net/llgarcia8363/projects';

export const cv: Record<'es' | 'en', CvContent> = {
  es: {
    lang: 'es-CO',
    fileName: 'laura-garcia-cv-ejemplo-es.pdf',
    docTitle: 'Laura García — CV de ejemplo',
    notice: 'CV DE EJEMPLO — completar antes de enviar',
    name: 'LAURA GARCÍA',
    role: 'Diseñadora gráfica',
    contact: '[Ciudad] | [Correo profesional] | [Teléfono]',
    portfolioLabel: 'Portafolio',
    portfolioPlaceholder: '[URL del portafolio]',
    behanceLabel: 'Behance',
    sections: [
      {
        heading: 'PERFIL PROFESIONAL',
        lines: ['[2–3 líneas sobre experiencia, especialización, fortalezas y aportes relevantes para la vacante.]'],
      },
      {
        heading: 'EXPERIENCIA PROFESIONAL',
        lines: [
          '[Cargo] — [Empresa] | [Mes/año – Mes/año]',
          '• [Acción realizada + entregable + propósito o resultado verificable.]',
          '• [Colaboración, alcance o contribución concreta.]',
        ],
      },
      {
        heading: 'PROYECTOS DESTACADOS',
        lines: ['[Proyecto] — [Rol, objetivo, entregables y enlace.]'],
      },
      {
        heading: 'HABILIDADES TÉCNICAS',
        lines: ['[Disciplinas de diseño y herramientas realmente dominadas.]'],
      },
      {
        heading: 'EDUCACIÓN',
        lines: ['[Título] — [Institución] | [Año]'],
      },
      {
        heading: 'IDIOMAS Y CERTIFICACIONES',
        lines: ['[Información verificable, si aplica.]'],
      },
    ],
  },
  en: {
    lang: 'en',
    fileName: 'laura-garcia-cv-ejemplo-en.pdf',
    docTitle: 'Laura García — Sample CV',
    notice: 'SAMPLE CV — complete before sending',
    name: 'LAURA GARCÍA',
    role: 'Graphic Designer',
    contact: '[City] | [Professional email] | [Phone]',
    portfolioLabel: 'Portfolio',
    portfolioPlaceholder: '[Portfolio URL]',
    behanceLabel: 'Behance',
    sections: [
      {
        heading: 'PROFESSIONAL SUMMARY',
        lines: ['[2–3 lines on experience, specialization, strengths and contributions relevant to the role.]'],
      },
      {
        heading: 'PROFESSIONAL EXPERIENCE',
        lines: [
          '[Job title] — [Company] | [Month/year – Month/year]',
          '• [Action taken + deliverable + purpose or verifiable result.]',
          '• [Collaboration, scope or concrete contribution.]',
        ],
      },
      {
        heading: 'SELECTED PROJECTS',
        lines: ['[Project] — [Role, goal, deliverables and link.]'],
      },
      {
        heading: 'TECHNICAL SKILLS',
        lines: ['[Design disciplines and tools actually mastered.]'],
      },
      {
        heading: 'EDUCATION',
        lines: ['[Degree] — [Institution] | [Year]'],
      },
      {
        heading: 'LANGUAGES AND CERTIFICATIONS',
        lines: ['[Verifiable information, if applicable.]'],
      },
    ],
  },
};

export { BEHANCE };
