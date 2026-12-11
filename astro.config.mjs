// @ts-check
import { defineConfig } from 'astro/config';

// Portable deploy config (see .claude/context/DECISIONS.md, D-003).
// GitHub Pages project site: SITE_URL=https://<user>.github.io BASE_PATH=/<repo>
// Custom domain or root host: SITE_URL=https://example.com BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://example.github.io',
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  trailingSlash: 'ignore',
});
