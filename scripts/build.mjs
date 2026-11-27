// Renders index.html (English) and es/index.html (Spanish) from content/*.mjs.
// Usage: node scripts/build.mjs        — no dependencies.
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import en from '../content/en.mjs';
import es from '../content/es.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://glenn.dellarocca.mx';
const V = Date.now().toString(36); // cache-buster for css/js

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const list = (items, fn) => items.map(fn).join('\n');

const icons = {
  download: '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  pin: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  sun: '<svg class="on-dark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="on-light" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
};

function page(c) {
  const other = c.altLang;
  const url = SITE + c.path;
  const d = c.featured.diagram;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Glenn Della Rocca',
    jobTitle: c.print.title,
    url: SITE + '/',
    email: 'mailto:glenn@dellarocca.mx',
    image: SITE + '/android-chrome-512x512.png',
    address: { '@type': 'PostalAddress', addressLocality: 'Culiacán', addressRegion: 'Sinaloa', addressCountry: 'MX' },
    sameAs: ['https://www.linkedin.com/in/gledros', 'https://github.com/Gledros'],
  };

  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.meta.title)}</title>
<meta name="description" content="${esc(c.meta.description)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="es" href="${SITE}/es/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(c.meta.title)}">
<meta property="og:description" content="${esc(c.meta.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/android-chrome-512x512.png">
<meta property="og:locale" content="${c.lang === 'es' ? 'es_MX' : 'en_US'}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script>try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/space-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(person)}</script>
</head>
<body>
<a class="skip" href="#main">${esc(c.ui.skip)}</a>

<div class="web">
<header class="topbar">
  <div class="wrap">
    <a class="brand" href="${c.path}">
      <img class="on-light" src="/assets/brand/icon.svg" alt="" width="36" height="36">
      <img class="on-dark" src="/assets/brand/icon-on-dark.svg" alt="" width="36" height="36">
      <span>Glenn Della Rocca</span>
    </a>
    <nav class="nav" aria-label="${c.lang === 'es' ? 'Principal' : 'Primary'}">
      <div class="nav-links">
        <a href="#work">${esc(c.ui.nav.work)}</a>
        <a href="#experience">${esc(c.ui.nav.experience)}</a>
        <a href="#skills">${esc(c.ui.nav.skills)}</a>
        <a href="#contact">${esc(c.ui.nav.contact)}</a>
      </div>
      <div class="lang" role="group" aria-label="${esc(c.ui.language)}">
        ${c.lang === 'en'
          ? `<span aria-current="true" lang="en">EN</span><a href="${other.path}" hreflang="es" lang="es" title="${other.name}">ES</a>`
          : `<a href="${other.path}" hreflang="en" lang="en" title="${other.name}">EN</a><span aria-current="true" lang="es">ES</span>`}
      </div>
      <button class="icon-btn" type="button" data-theme-toggle hidden data-to-light="${esc(c.ui.themeToLight)}" data-to-dark="${esc(c.ui.themeToDark)}" aria-label="${esc(c.ui.themeToDark)}">${icons.moon}${icons.sun}</button>
      <a class="btn btn-inv" href="${c.ui.cvFile}" download>${icons.download}${esc(c.ui.cv)}</a>
    </nav>
  </div>
</header>

<main id="main">
  <section class="wrap hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
      <h1 id="hero-title">${esc(c.hero.h1a)}<br><span>${esc(c.hero.h1b)}</span></h1>
      <p class="lede">${esc(c.hero.lede)}</p>
      <div class="actions">
        <a class="btn btn-primary" href="#experience">${esc(c.hero.ctaPrimary)}</a>
        <a class="btn btn-ghost" href="#contact">${esc(c.hero.ctaSecondary)}</a>
      </div>
      <p class="where">${icons.pin}${esc(c.hero.where)}</p>
    </div>
    <div class="stack" role="img" aria-label="${esc(c.hero.stackLabel)}">
      <div class="stack-end" aria-hidden="true"><span>${esc(c.hero.top)}</span><span>↓</span></div>
      <div class="slab slab-4"><small>04 · CLOUD &amp; IaC</small><strong>AWS Lambda · CloudFront · S3 · SST / Pulumi</strong></div>
      <div class="slab slab-3"><small>03 · BACKEND &amp; DATA</small><strong>Node · Hono · NestJS · Postgres / Neon</strong></div>
      <div class="slab slab-2"><small>02 · WEB</small><strong>Astro · Svelte 5 · SvelteKit · React</strong></div>
      <div class="slab slab-1"><small>01 · FIRMWARE &amp; PCB</small><strong>ESP32 · ESP-IDF · embedded C · KiCad</strong></div>
      <div class="stack-end bottom" aria-hidden="true"><span>${esc(c.hero.bottom)}</span></div>
    </div>
  </section>

  <section class="strip" aria-label="${esc(c.statsLabel)}">
    <dl class="wrap">
${list(c.stats, (s) => `      <div class="stat"><dt>${esc(s.label)}</dt><dd>${esc(s.big)}</dd></div>`)}
    </dl>
  </section>

  <section id="work" class="wrap featured" aria-labelledby="work-title">
    <div class="section-head">
      <p class="eyebrow">${esc(c.featured.eyebrow)}</p>
      <h2 id="work-title" class="h2">${esc(c.featured.title)}</h2>
    </div>
    <div class="feature-card">
      <div class="feature-copy">
        <p class="big">${esc(c.featured.lede)}</p>
        <ul>
${list(c.featured.points, (p) => `          <li>${esc(p)}</li>`)}
        </ul>
        <ul class="chips" aria-label="Stack">
${list(c.featured.tech, (t) => `          <li class="chip">${esc(t)}</li>`)}
        </ul>
        <p class="feature-meta">${esc(c.featured.role)} · ${esc(c.featured.dates)}</p>
      </div>
      <figure class="diagram">
        <div role="img" aria-label="${esc(d.label)}" style="display:flex;flex-direction:column;gap:12px">
          <div class="d-row"><div class="d-box">${esc(d.field)}</div><div class="d-box">${esc(d.partner)}</div></div>
          <div class="d-links" aria-hidden="true"><i></i><i></i></div>
          <div class="d-row"><div class="d-box hot">${esc(d.app)}</div><div class="d-box edge">${esc(d.webhook)}</div></div>
          <div class="d-links" aria-hidden="true"><i></i><i></i></div>
          <div class="d-box d-db"><span>Neon Postgres · Drizzle</span><div class="d-tenants"><span>tenant A</span><span>tenant B</span><span>tenant C</span></div><em>${esc(d.db)}</em></div>
          <div class="d-box dash">${esc(d.s3)}</div>
          <div class="d-box inv">${esc(d.fleet)}</div>
        </div>
        <figcaption>${esc(d.caption)}</figcaption>
      </figure>
    </div>
  </section>

  <section id="experience" class="wrap experience" aria-labelledby="exp-title">
    <div class="exp-head">
      <div class="section-head">
        <p class="eyebrow">${esc(c.experience.eyebrow)}</p>
        <h2 id="exp-title" class="h2">${esc(c.experience.title)}</h2>
      </div>
      <div class="filters" role="group" aria-label="${esc(c.experience.filterLabel)}" data-filters hidden>
${list(Object.entries(c.experience.filters), ([k, label]) => `        <button type="button" data-filter="${k}" aria-pressed="${k === 'all'}">${esc(label)}</button>`)}
      </div>
    </div>
    <p class="sr-only" aria-live="polite" data-filter-status data-prefix="${esc(c.experience.showing)}"></p>
    <ol class="roles">
${list(c.roles, (r) => `      <li class="role" data-tags="${r.tags.join(' ')}">
        <div class="role-when">
          <span class="dates">${esc(r.dates)}</span>
          <span>${esc(r.sector)}</span>
        </div>
        <div class="role-what">
          <div>
            <h3>${esc(r.company)}</h3>
            <p class="title">${esc(r.role)}</p>
          </div>
          <ul>
${list(r.points, (p) => `            <li>${esc(p)}</li>`)}
          </ul>
          <ul class="chips" aria-label="Stack">${r.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
${r.link ? `          <a class="role-link" href="${r.link.href}">${esc(r.link.label)} ↗</a>` : ''}
        </div>
      </li>`)}
    </ol>
  </section>

  <section id="skills" class="skills" aria-labelledby="skills-title">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${esc(c.skills.eyebrow)}</p>
        <h2 id="skills-title" class="h2">${esc(c.skills.title)}</h2>
      </div>
      <div class="skill-grid">
${list(c.skills.groups, (g) => `        <div class="card"><h3>${esc(g.name)}</h3><p>${esc(g.items)}</p></div>`)}
      </div>
      <div class="cards-row">
        <div class="card"><h3>${esc(c.skills.eduTitle)}</h3>${c.skills.education.map((e) => `<p>${esc(e)}</p>`).join('')}</div>
        <div class="card"><h3>${esc(c.skills.langTitle)}</h3><p>${esc(c.skills.languages)}</p></div>
      </div>
    </div>
  </section>
</main>

<footer id="contact" class="wrap contact">
  <div class="contact-top">
    <div>
      <h2>${esc(c.contact.title)}</h2>
      <p>${esc(c.contact.body)}</p>
    </div>
    <ul class="contact-links">
      <li><a href="mailto:glenn@dellarocca.mx">glenn@dellarocca.mx</a></li>
      <li><a href="https://www.linkedin.com/in/gledros" rel="me">linkedin.com/in/gledros</a></li>
      <li><a href="https://github.com/Gledros" rel="me">github.com/Gledros</a></li>
    </ul>
  </div>
  <div class="contact-bottom">
    <img class="on-light" src="/assets/brand/logo-horizontal.svg" alt="Glenn Della Rocca — End-to-end systems engineering" width="300" height="95">
    <img class="on-dark" src="/assets/brand/logo-horizontal-on-dark.svg" alt="Glenn Della Rocca — End-to-end systems engineering" width="300" height="95">
    <small>${esc(c.contact.copyright)}</small>
  </div>
</footer>
</div>

${printCv(c)}

<script src="/assets/site.js?v=${V}" defer></script>
</body>
</html>
`;
}

function printCv(c) {
  const p = c.print;
  const role = (r) => `  <section class="pcv-role">
    <h3><span>${esc(r.company)} <small>· ${esc(r.role)}</small></span><time>${esc(r.dates)}</time></h3>
${r.note ? `    <p class="pcv-note">${esc(r.note)}</p>` : ''}
    <ul>
${list(r.points, (x) => `      <li>${esc(x)}</li>`)}
    </ul>
  </section>`;
  return `<article class="print-cv" lang="${c.lang}">
  <header class="pcv-head">
    <div class="pcv-id">
      <img src="/assets/brand/icon.svg" alt="" width="48" height="48">
      <div><h1>${esc(p.name)}</h1><p>${esc(p.title)}</p></div>
    </div>
    <ul class="pcv-contact">
${list(p.contact, (x) => `      <li>${esc(x)}</li>`)}
      <li>glenn.dellarocca.mx</li>
    </ul>
  </header>
  <p class="pcv-summary">${esc(p.summary)}</p>

  <h2>${esc(p.h.skills)}</h2>
  <dl class="pcv-skills">
${list(c.skills.groups, (g) => `    <dt>${esc(g.name)}</dt><dd>${esc(g.items)}</dd>`)}
  </dl>

  <h2>${esc(p.h.project)}</h2>
${role({ company: p.project.name, role: p.project.role, dates: p.project.dates, points: p.project.points })}

  <h2>${esc(p.h.experience)}</h2>
${list(p.roles, role)}

  <h2>${esc(p.h.education)} · ${esc(p.h.languages)}</h2>
  <div class="pcv-edu">
${list(p.education, (e) => `    <p><strong>${esc(e.title)}</strong> — ${esc(e.detail)}</p>`)}
    <p><strong>${esc(p.h.languages)}:</strong> ${esc(p.languages)}</p>
  </div>

</article>`;
}

for (const c of [en, es]) {
  const out = join(ROOT, c.path === '/' ? 'index.html' : join(c.path, 'index.html'));
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, page(c));
  console.log('wrote', out.replace(ROOT + '/', ''));
}
