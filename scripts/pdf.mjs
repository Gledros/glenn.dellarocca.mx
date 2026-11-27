// Renders the printed CV (the page's print stylesheet) to cv/*.pdf.
// Usage: npm i -D playwright && npx playwright install chromium && node scripts/pdf.mjs
// Uses the same @media print rules a visitor gets with Ctrl/Cmd + P.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage();
await mkdir(join(ROOT, 'cv'), { recursive: true });
for (const [path, file] of [['/', 'Glenn_Della_Rocca_CV_EN.pdf'], ['/es/', 'Glenn_Della_Rocca_CV_ES.pdf']]) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join(ROOT, 'cv', file), format: 'Letter', preferCSSPageSize: true, printBackground: true });
  console.log('wrote cv/' + file);
}
await browser.close();
server.close();
