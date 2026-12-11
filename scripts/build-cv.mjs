// Generates the sample CV PDFs into public/cv/ and their first-page previews
// into public/cv/previews/ (D-007, D-013).
// Usage: CV_PORTFOLIO_URL=https://... npm run cv
// Commit the regenerated files together with any CV content change.
// Previews need macOS `sips` and `cwebp`; without them the PDFs are still
// generated and the existing previews are kept.
import { execFileSync } from 'node:child_process';
import { createWriteStream, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { cv, BEHANCE } from '../src/data/cv.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'cv');
const previewDir = join(outDir, 'previews');
mkdirSync(previewDir, { recursive: true });

const portfolioUrl = process.env.CV_PORTFOLIO_URL;
const MM = 72 / 25.4;
const MARGIN = 18 * MM;
const INK = '#111111';
const GRAY = '#444444';

function build(content) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: MARGIN,
      lang: content.lang,
      tagged: true,
      displayTitle: true,
      info: {
        Title: content.docTitle,
        Author: 'Laura García',
        Subject: content.notice,
        Keywords: 'CV, diseño gráfico, graphic design, portfolio',
        CreationDate: new Date('2026-12-10T00:00:00Z'),
      },
    });
    const file = join(outDir, content.fileName);
    const stream = createWriteStream(file);
    doc.pipe(stream);

    const width = doc.page.width - 2 * MARGIN;
    const text = (str, opts = {}) => doc.text(str, { width, lineGap: 2, ...opts });

    doc.font('Helvetica-Bold').fontSize(9).fillColor(GRAY);
    text(content.notice);
    doc.moveDown(0.8);

    doc.font('Helvetica-Bold').fontSize(20).fillColor(INK);
    text(content.name);
    doc.font('Helvetica').fontSize(12).fillColor(INK);
    text(content.role);
    doc.moveDown(0.3);
    doc.fontSize(10.5).fillColor(GRAY);
    text(content.contact);
    // One link per line so URLs never wrap mid-link.
    text(`${content.portfolioLabel}: ${portfolioUrl ?? content.portfolioPlaceholder}`);
    text(`${content.behanceLabel}: ${BEHANCE}`);

    for (const section of content.sections) {
      doc.moveDown(1);
      doc.font('Helvetica-Bold').fontSize(11).fillColor(INK);
      text(section.heading);
      const y = doc.y + 1;
      doc.moveTo(MARGIN, y).lineTo(MARGIN + width, y).lineWidth(0.5).strokeColor('#999999').stroke();
      doc.y = y + 4;
      doc.font('Helvetica').fontSize(10.5).fillColor(INK);
      for (const line of section.lines) {
        text(line, { paragraphGap: line.startsWith('• ') ? 1 : 2 });
      }
    }

    if (doc.bufferedPageRange().count > 1) {
      reject(new Error(`${content.fileName} exceeds one page`));
    }
    doc.end();
    stream.on('finish', () => resolve(file));
    stream.on('error', reject);
  });
}

function hasCommand(cmd) {
  try {
    execFileSync('which', [cmd], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

/** Render page 1 of a PDF to an 800px-wide WebP preview. */
function renderPreview(pdfFile, fileName) {
  const png = join(tmpdir(), `${fileName}.png`);
  const webp = join(previewDir, fileName.replace(/\.pdf$/, '.webp'));
  execFileSync('sips', ['-s', 'format', 'png', '-Z', '1600', pdfFile, '--out', png], { stdio: 'ignore' });
  execFileSync('cwebp', ['-quiet', '-q', '85', '-resize', '800', '0', png, '-o', webp]);
  rmSync(png, { force: true });
  return webp;
}

const canPreview = hasCommand('sips') && hasCommand('cwebp');
if (!canPreview) {
  console.warn('sips or cwebp not found: PDFs generated, previews not regenerated.');
}

for (const content of Object.values(cv)) {
  const file = await build(content);
  console.log(`Wrote ${file}`);
  if (canPreview) {
    console.log(`Wrote ${renderPreview(file, content.fileName)}`);
  }
}
