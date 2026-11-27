# glenn.dellarocca.mx

Static site served by GitHub Pages from `main` at https://glenn.dellarocca.mx (custom domain in `CNAME` and in Settings → Pages).
DNS (Dynadot): `CNAME  glenn  →  gledros.github.io`. No build step runs on GitHub — the HTML is committed.

## Edit content
1. Change text in `content/en.mjs` (English, `/`) or `content/es.mjs` (Spanish, `/es/`).
   - Top part = the web page. `print:` = the full CV used when printing and for the PDFs.
2. `npm run build` → regenerates `index.html` and `es/index.html`.
3. `npm run pdf` → regenerates `cv/Glenn_Della_Rocca_CV_EN.pdf` and `_ES.pdf` from the print stylesheet
   (first time: `npm i && npx playwright install chromium`). Check both stay at 2 pages.
4. Commit and push.

Preview locally: `npm run serve`, open http://localhost:8080.

## How it works
- `assets/site.css` — light/dark tokens (follows the system; the top-bar toggle saves a choice in `localStorage`),
  logo swaps via `.on-light` / `.on-dark`, and the `@media print` CV layout (Letter or A4, 0.5 in × 0.6 in margins).
- `assets/site.js` — theme toggle + experience filter. Everything works without it.
- `assets/brand/` — all logo variants. `assets/fonts/` — self-hosted Inter, Space Grotesk, JetBrains Mono (OFL).
- `wattles/` — the previous quote landing page, kept as-is.
