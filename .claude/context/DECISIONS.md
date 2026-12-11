# Decision Log

Append-only record of material technical and scope decisions. Never edit or delete past entries; to change a decision, add a new entry with `Supersedes: D-XXX` and set the old entry's status to `superseded by D-YYY`. Skip minor, easily reversible details.

Entry format:

```md
## D-NNN — Short title
- Date: YYYY-MM-DD · Phase: <phase> · Status: accepted | superseded by D-NNN
- Decision: what was decided.
- Why: reason.
- Alternatives: options considered and why rejected.
```

---

## D-001 — Language convention
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: superseded by D-004
- Decision: Code, comments, commits, instructions and context docs in English. Site and CV content in Spanish. Explanations to users in Spanish unless they ask otherwise.
- Why: English keeps code and tooling conventional; the audience of the site and CV is Spanish-speaking; the project owner prefers Spanish explanations.
- Alternatives: Personal-only preference in assistant memory (rejected: not shared or versioned).

## D-002 — Astro as framework
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Decision: Confirm Astro static output with TypeScript and native CSS, as in the brief.
- Why: Pure static HTML/CSS with near-zero JS, reusable components, content separated from presentation, output served by any static host.
- Alternatives: Plain HTML (harder to maintain as it grows); Next.js (overkill, pushes React and Vercel); Eleventy (valid, weaker portfolio ecosystem).

## D-003 — Portable static deploy configuration
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Decision: Pure static output with no platform adapters or serverless functions. `site` and `base` read from `SITE_URL` and `BASE_PATH` env vars with GitHub Pages defaults. Internal paths always built from `import.meta.env.BASE_URL`. Indexing controlled by `PUBLIC_ALLOW_INDEX` (default: noindex). GitHub Actions workflow only builds and deploys. Document the variables in README.
- Why: Allow a later move from GitHub Pages to Cloudflare Pages, Netlify or Vercel plus a custom domain by changing env vars only (`BASE_PATH=/`), with no code or path rewrites.
- Alternatives: Hardcoded GitHub Pages base path (rejected: path rewrites on migration).
- Migration path: connect repo to the new host, build `npm run build`, output `dist`, set `BASE_PATH=/` and `SITE_URL`, add the domain and its DNS records, then disable GitHub Pages or redirect.

## D-004 — Language rules by artifact type
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Supersedes: D-001
- Decision: Docs (instructions, context, phases, README, decision log) may be written in any language. Explanations to users are in Spanish, translating doc content as needed. Code and infrastructure (identifiers, comments, commits, config, CI) are in English. User-facing site and CV text is kept out of code in centralized content files, with Spanish as the default language.
- Why: Lets contributors write docs in their own language without blocking work, keeps code and tooling conventional, and keeps displayed text separate so it can be translated later.
- Alternatives: All docs in English (rejected: forces translating existing Spanish docs such as the Phase 01 document).

## D-005 — Translation strategy: single-language site, multi-language CV
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Decision: The site ships as one Spanish version only, with no per-language routes or builds. Its text lives in i18n-ready content files (`src/data/`), and visitors translate it automatically with their browser's built-in translator (Google Translate in Chrome). Markup must support that: correct `lang="es"`, real text instead of text baked into images, and `translate="no"` on proper names and brand terms. The CV is the exception: it ships as one PDF per language, generated from per-locale CV content. Initial locales are `es` and `en`; the files are `cv-laura-garcia-es.pdf` and `cv-laura-garcia-en.pdf`. The CV section links each file with its `hreflang`.
- Why: The owner wants automatic translation without maintaining several site versions. A CV, however, is a document sent to recruiters and parsed by ATS, so it needs a fixed, reviewed text per language.
- Alternatives: Embedded Google Translate website widget (rejected: officially discontinued for new sites, injects a third-party script and cookies with privacy implications, and duplicates what browsers already do); per-language site builds (rejected: the owner wants a single site); machine translation at build time (rejected: API key, possible cost, MVP scope).

## D-006 — Git and commit policy
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Decision: Adopt the "Git and commit conventions" section of `CLAUDE.md`. In short: Conventional Commits in English; small atomic commits; local commits allowed without per-commit approval; pushes and deployments need explicit approval; no AI attribution trailers; no Git hooks or enforcement dependencies.
- Why: Keep history readable and reviewable, let the assistant work autonomously locally, and keep anything outward-facing under the owner's control.
- Alternatives: Commitlint or Husky enforcement (rejected: extra dependencies, not requested).

## D-007 — CV PDFs as versioned public assets
- Date: 2026-12-10 · Phase: pre-Phase 01 planning · Status: accepted
- Decision: A local script (`npm run cv`) generates the CV PDFs from the per-locale CV content and writes them to `public/cv/`. The PDFs are committed as versioned public assets, an explicit exception to the "no generated artifacts" commit rule. The CI build only copies them; it does not generate them. Regenerate and commit the PDFs in the same commit whenever the CV content changes.
- Why: Keeps CI simple and free of heavy dependencies such as a headless browser, and makes each PDF reviewable in history.
- Alternatives: Generate the PDFs in CI during the build (rejected: requires Playwright or Puppeteer in CI, slower builds, and the PDFs are not reviewable before deploy).

## D-008 — Node.js 24 runtime
- Date: 2026-12-10 · Phase: Phase 01 · Status: accepted
- Decision: Pin Node.js 24 in `.nvmrc`, used both locally (nvm) and in CI (`node-version-file`).
- Why: Astro 7.5 requires Node >= 22.23.4; the local default was 22.17. Node 24 is the current LTS and runs `src/data/cv.ts` directly through native type stripping, so the CV script needs no TS build step.
- Alternatives: Downgrade Astro to an older major (rejected: older stack for no benefit).

## D-009 — Behance projects: real links, placeholder images
- Date: 2026-12-10 · Phase: Phase 01 · Status: accepted
- Decision: Show 4 real projects whose titles and URLs were verified in a browser on the public profile: Branding Santo Bambú, Omnia Branding, Creación de Logo 5TO ELEMENTO, Piezas Para Redes Sociales. Covers are marked "All Rights Reserved" and no reuse authorization exists, so each card uses an original abstract SVG labeled «Ejemplo de presentación». Categories are omitted because none could be verified. Political-campaign projects were not selected, to keep the demo neutral.
- Why: Follows the brief's fallback for unauthorized images without inventing titles, categories or URLs.
- Alternatives: Hotlinking Behance covers (rejected: no permission, and the brief forbids hotlinks); downloading covers without authorization (rejected).
- Pending: Laura's authorization to use the real covers (README explains the swap).

## D-010 — CV file naming and generator
- Date: 2026-12-10 · Phase: Phase 01 · Status: accepted
- Decision: The CV files are named `public/cv/laura-garcia-cv-ejemplo-<lang>.pdf`, which combines the brief's name with D-005's per-language files and D-007's folder. They are generated with pdfkit using the Helvetica standard font, as tagged PDFs with a language set, on one A4 page.
- Why: pdfkit produces selectable, correctly ordered text with a single small dev dependency (text order verified with pypdf).
- Alternatives: Headless-browser print to PDF (rejected: heavy dependency, per D-007).

## D-011 — Initial deploy URL: GitHub Pages subpath
- Date: 2026-12-10 · Phase: Phase 01 · Status: accepted
- Decision: Deploy to GitHub Pages in the public repo `MiguelALF12/lauragarcia-portfolio`. The owner's account already maps its user site to `miguelalf12.me`, so the site is served at `https://miguelalf12.me/lauragarcia-portfolio/`. The repo variable `SITE_URL=https://miguelalf12.me` is set, and `BASE_PATH` stays `/lauragarcia-portfolio`.
- Why: The owner chose the initial plan. A custom domain for Laura comes later, and other hosts are not wanted yet.
- Alternatives: Subdomain such as `laura.miguelalf12.me` (deferred: the URL carries the owner's name); Cloudflare Pages or Netlify root URL (deferred by the owner); Laura's own domain (later phase, paid). All of them only need `BASE_PATH=/` and `SITE_URL` (D-003).

## D-012 — Rose as primary color; real Behance covers
- Date: 2026-12-10 · Phase: Phase 01 (adjustments) · Status: accepted
- Supersedes: D-009 (images only; the selected projects stay the same)
- Decision: The primary action color changes from purple `#59416F` to deep dusty rose `#9E4F62` (hover `#8E4457`; 5.6:1 contrast with white text). The About band changes from lavender to soft blue. Purple stays only as a small accent in the illustrations. The project cards use the real Behance covers, downloaded as the 808 × 632 px thumbnails and stored as WebP in `public/images/projects/`. The cards no longer carry the «Ejemplo de presentación» label.
- Why: The owner asked for more rose and less purple. Laura authorized reusing her covers, as the owner confirmed on 2026-12-10, which makes the demo look real.
- Alternatives: Keep the brief's purple action color (rejected by the owner); a lighter rose button (rejected: insufficient contrast for white text).

## D-013 — CV previews and equal-width buttons
- Date: 2026-12-10 · Phase: Phase 01 (adjustments) · Status: accepted
- Decision: The CV section shows first-page previews of both PDFs, generated by `npm run cv` with macOS `sips` and `cwebp` into `public/cv/previews/` and versioned like the PDFs (D-007). The previews replace the decorative A4 drawing. Each preview opens its PDF in a new tab. Each language row offers «Ver PDF» and «Descargar». Buttons in a group share one width (`.button-group`). Standalone buttons have a 12.5rem minimum width, and on phones every button is full width.
- Why: The owner asked for a PDF preview and for consistent button sizes. An image preview works on every phone, while an embedded PDF iframe does not render on most mobile browsers.
- Alternatives: Embedded PDF iframe (rejected: poor mobile support); rendering the previews in CI (rejected: heavy dependency, per D-007).

## D-014 — Refinement before presenting to Laura
- Date: 2026-12-10 · Phase: Phase 01 (refinement) · Status: accepted
- Decision: Simplify the copy so the four Behance projects carry the page.
  - Hero: keeps the badge, eyebrow, title, subtitle and two CTAs. The descriptive paragraph is removed.
  - Projects: the Behance link moves next to the section title as a text link, and the bottom button is removed.
  - CV: titled «CV de ejemplo», with a one-line intro, both previews, «Ver PDF» and «Descargar» per language, and a short note that it is not Laura's final CV. The feature list, the writing example and the ATS note are removed.
  - About: the edit note is removed, and the bio is shown as an editorial lead under the «Sobre mí» eyebrow.
  - Contact: «Conectemos» becomes «Sigue mi trabajo», with a «Ver perfil en Behance» button, so the page does not imply a direct contact channel.
  - Demo notices: consolidated into the hero badge and one footer line, plus the CV's own "example" label.
- Why: The owner asked to reduce tutorial-like and repeated text before showing the site to Laura. This deliberately departs from brief §3 (hero paragraph, CV writing example and ATS note, «Conectemos» title) at the owner's current instruction.
- Alternatives: Keep the brief's full CV explanations (rejected: they make the section read like a tutorial).
