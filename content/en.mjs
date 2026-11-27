// English content for glenn.dellarocca.mx — edit here, then run `node scripts/build.mjs`.
export default {
  lang: 'en',
  path: '/',
  altLang: { code: 'es', label: 'ES', path: '/es/', name: 'Español' },
  meta: {
    title: 'Glenn Della Rocca — Senior Full-Stack Engineer · Cloud & Embedded',
    description:
      'Senior full-stack engineer in Culiacán, Mexico. Serverless AWS, Postgres, Astro/Svelte and React, and ESP32 firmware — from cloud to machine.',
  },
  ui: {
    skip: 'Skip to content',
    nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    language: 'Language',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    cv: 'CV (PDF)',
    cvFile: '/cv/Glenn_Della_Rocca_CV_EN.pdf',
    present: 'Present',
  },
  hero: {
    eyebrow: 'Senior Full-Stack Engineer · Cloud & Embedded',
    h1a: 'From cloud',
    h1b: 'to machine.',
    lede:
      'I take products from blank repo to revenue — Postgres schemas, serverless AWS, Astro/Svelte and React front ends, and ESP32 firmware. Repeatedly the first — and often the only — engineer on systems that became core infrastructure.',
    ctaPrimary: 'See my experience',
    ctaSecondary: 'Get in touch',
    where: 'Culiacán, Sinaloa, Mexico · Open to remote (US / Canada)',
    stackLabel: 'The layers I own: cloud and infrastructure, backend and data, web, and firmware and PCB.',
    top: 'cloud',
    bottom: 'machine',
  },
  stats: [
    { big: '2017', label: 'shipping production software since' },
    { big: '7 weeks', label: 'blank repo to production (BeyondFit)' },
    { big: '53% → 31%', label: 'bounce rate on a fintech product' },
    { big: '5 days → 2 hours', label: 'inventory processing with a custom index pipeline' },
  ],
  statsLabel: 'Highlights',
  featured: {
    eyebrow: 'Selected project',
    title: 'GG Games — ride-fleet platform',
    role: 'Software Engineer · sole engineer',
    dates: 'Feb 2024 – Present',
    lede:
      'The ride-fleet platform I first built in 2017, now rebuilt from the ground up — firmware, serverless backend and web, owned end to end.',
    points: [
      'Re-architected the fleet’s IoT control on ESP32 — firmware on ESP-IDF, on a smaller, more resilient PCB from off-the-shelf parts.',
      'Serverless platform with per-client revenue splits, 20+ ride types, eight-role access control and a bilingual public catalogue.',
      'Database-per-tenant isolation: a registration webhook stands up a dedicated database and seeds its role accounts.',
      'Mobile-first field inspections — geo-tagged photo reports upload straight to S3, keeping large files off Lambda.',
    ],
    tech: ['ESP32 · ESP-IDF', 'SvelteKit', 'Lambda + Middy', 'Neon', 'Drizzle', 'Clerk', 'S3', 'SST', 'Vitest', 'Playwright'],
    diagram: {
      label:
        'GG Games architecture: field staff and partner sign-ups reach a SvelteKit app on Lambda; a registration webhook provisions one Neon Postgres database per tenant; photos upload straight to S3 with presigned URLs; the ride fleet runs ESP32 controllers on a custom PCB.',
      field: 'field staff · phone',
      partner: 'new partner sign-up',
      app: 'SvelteKit on λ · Middy · Clerk',
      webhook: 'registration webhook → provision',
      db: 'one database per tenant',
      s3: 'photos → S3 via presigned URL (skips Lambda)',
      fleet: 'ride fleet · ESP32 · ESP-IDF · custom PCB',
      caption:
        'Partner data stays fully separated; large uploads never touch Lambda. Provisioned with SST and GitHub Actions.',
    },
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I’ve built',
    filterLabel: 'Filter experience by area',
    filters: { all: 'All', cloud: 'Cloud', backend: 'Backend', frontend: 'Frontend', embedded: 'Embedded', lead: 'Leadership' },
    showing: 'Showing roles tagged',
  },
  roles: [
    {
      company: 'BeyondFit',
      sector: 'Nutrition & coaching SaaS · own product',
      role: 'Founder & Sole Engineer',
      dates: 'Jun 2026 – Present',
      tags: ['cloud', 'backend', 'frontend', 'lead'],
      points: [
        'Spanish-language platform live in seven weeks: pnpm monorepo, eight Lambdas, Astro SSR, Svelte 5, Hono and Neon Postgres on SST.',
        'One CloudFront router with per-path Lambdas via Function URLs — same-origin by design, no CORS.',
        'Ephemeral test databases: each Playwright run forks a fresh Neon branch and tears it down.',
      ],
      tech: ['Astro SSR', 'Svelte 5', 'Hono', 'Neon', 'CloudFront', 'SST', 'Playwright'],
      link: { href: 'https://beyond-fit.dellarocca.mx', label: 'beyond-fit.dellarocca.mx' },
    },
    {
      company: 'GG Games',
      sector: 'Entertainment / IoT-enabled retail · Culiacán',
      role: 'Software Engineer — sole engineer',
      dates: 'Feb 2024 – Present',
      tags: ['embedded', 'cloud', 'backend', 'frontend', 'lead'],
      points: [
        'Leading the ground-up rebuild of the platform I built in 2017 (see selected project).',
        'Automated provisioning and deployment with SST and GitHub Actions; Vitest and Playwright gate every change.',
      ],
      tech: ['ESP32 · ESP-IDF', 'SvelteKit', 'Lambda + Middy', 'Neon', 'SST'],
    },
    {
      company: 'Altimetrik México',
      sector: 'Consulting · fintech & banking',
      role: 'Full-Stack Engineer',
      dates: 'May 2022 – Oct 2023',
      tags: ['frontend', 'backend'],
      points: [
        'Cut bounce rate from 53% to 31% on a fintech’s React + TypeScript product.',
        'Backend lead on an internal NestJS + GraphQL platform that replaced manual cross-department workflows.',
      ],
      tech: ['React', 'TypeScript', 'NestJS', 'GraphQL'],
    },
    {
      company: 'Palermo Entertainment R&D',
      sector: 'Casino gaming',
      role: 'Senior Backend Engineer & Project Lead',
      dates: 'Jun 2021 – May 2022',
      tags: ['backend', 'cloud', 'lead'],
      points: [
        'Led “SoFi”, the company’s first in-house system, as sole backend engineer while managing the frontend team.',
        '+12% new-customer conversion and −20% fraud incidents via an ETL hub that surfaced VIP players.',
        '+16% casino attendance and games played through a redesigned bonus and cash-reward engine.',
      ],
      tech: ['Python / Flask', 'SQLAlchemy', 'Celery', 'PostgreSQL', 'Nginx', 'DigitalOcean'],
    },
    {
      company: 'CONNEXA',
      sector: 'Freelance · IT',
      role: 'Senior Full-Stack Developer',
      dates: 'Feb 2021 – Jun 2021',
      tags: ['frontend', 'backend'],
      points: [
        'Inventory data processing from 5 days to under 2 hours with a custom Python indexing pipeline.',
        'RFQ generation from hours to under 20 minutes at 99% quote accuracy.',
      ],
      tech: ['Svelte 3', 'TypeScript', 'Python / Flask'],
    },
    {
      company: 'GG Games',
      sector: 'Entertainment / IoT-enabled retail · Culiacán',
      role: 'Web Developer & Project Lead',
      dates: 'Jul 2017 – Sep 2019',
      tags: ['embedded', 'backend', 'frontend', 'lead'],
      points: [
        'Built the company’s first custom software: Flask API, PostgreSQL schema and a vanilla-JS PWA.',
        'Designed a control PCB from schematic to production, enabling remote enable/disable of every machine.',
        'Eliminated cash-handling theft and made per-machine revenue auditable for the first time.',
      ],
      tech: ['Flask', 'PostgreSQL', 'PWA', 'PCB design', 'DigitalOcean'],
    },
  ],
  skills: {
    eyebrow: 'Toolbox',
    title: 'Core skills',
    groups: [
      { name: 'Languages', items: 'TypeScript, JavaScript (ES6+), Python, SQL' },
      { name: 'Frontend', items: 'Astro, Svelte 5, SvelteKit, React, Tailwind CSS, SCSS/SASS, Storybook, design systems' },
      { name: 'Backend', items: 'Node.js, Hono, NestJS, Express, Flask, REST & GraphQL APIs, Zod, Celery' },
      { name: 'Data', items: 'PostgreSQL & Neon, MySQL, MongoDB, DynamoDB, Drizzle ORM, TypeORM, SQLAlchemy' },
      { name: 'Cloud & DevOps', items: 'AWS (Lambda, CloudFront, API Gateway, S3, EC2, ECS), SST / Pulumi IaC, GitHub Actions, CI/CD, DigitalOcean, Nginx, Linux & Bash' },
      { name: 'Quality & Security', items: 'Vitest, Playwright, Chromatic visual regression, ephemeral test environments, RBAC & session-claim authz, Clerk, webhook signature verification' },
      { name: 'Embedded & IoT', items: 'ESP32 / Espressif, embedded C, custom firmware, PCB design, hardware–cloud integration' },
      { name: 'Practice', items: 'System architecture & ADRs, technical leadership, code review, Agile/Scrum, Jira, Figma' },
    ],
    eduTitle: 'Education',
    education: [
      'BEng, Computer Systems Engineering — TecNM Campus Culiacán, 2012–2017. Graduated with honours; thesis on GPU-accelerated kNN for time-series forecasting.',
      'Graduate studies, MSc in Computational Sciences — TecNM Campus Culiacán, 2019–2021.',
    ],
    langTitle: 'Languages',
    languages: 'Spanish — native · English — professional working proficiency',
  },
  contact: {
    title: 'Have a system that needs an owner?',
    body: 'Open to senior, staff and founding-engineer roles — remote across the US and Canada, or hybrid in Culiacán.',
    copyright: '© 2026 Glenn Della Rocca · glenn.dellarocca.mx',
  },

  // ——— Printed CV (shown on print / Save as PDF) ———
  print: {
    name: 'Glenn Della Rocca Suasnavar',
    title: 'Senior Full-Stack Engineer · Cloud Architecture & Embedded Systems',
    contact: ['glenn@dellarocca.mx', 'linkedin.com/in/gledros · github.com/Gledros', 'Culiacán, Mexico · remote (US / Canada)'],
    summary:
      'Full-stack engineer building production software since 2017, taking products from blank repo to revenue — Postgres schemas, serverless AWS infrastructure, Astro/Svelte and React front ends, and ESP32 firmware. Repeatedly the first and often only engineer on greenfield systems that became core operating infrastructure, across fintech, banking, casino gaming and IoT-enabled retail. Owns architecture and delivery end to end, documents decisions, and holds solo work to team standards.',
    h: {
      skills: 'Core skills',
      project: 'Selected project',
      experience: 'Professional experience',
      education: 'Education',
      languages: 'Languages',
    },
    project: {
      name: 'BeyondFit',
      role: 'Founder & Sole Engineer · beyond-fit.dellarocca.mx',
      dates: 'Jun 2026 – Present',
      points: [
        'Designed, built and shipped a live Spanish-language nutrition and coaching platform single-handedly, reaching production in seven weeks — a four-package pnpm monorepo running eight Lambdas on AWS with Astro SSR, Svelte 5 islands, Hono APIs and Neon Postgres, provisioned as code with SST.',
        'Architected a single-CloudFront-Router topology: the SSR Lambda is the catch-all origin and each API Lambda attaches at a disjoint path via Function URL — same-origin by design, no CORS, with cold starts, memory, concurrency and least-privilege secrets independent per function.',
        'Built a three-role authorization model (admin / coach / member) resolved from verified session claims rather than request payloads, with route-level guards and deliberate IDOR defenses.',
        'Engineered per-run ephemeral test databases: Playwright forks a fresh Neon branch from a schema-only baseline, seeds it and tears it down with leak-safe cleanup.',
        'Built bilingual, accent-insensitive ingredient search over ~8,200 curated USDA FoodData Central entries; held solo work to team standards with five ADRs, domain glossaries, a 52-primitive design-token system and unit, E2E and visual-regression gates in CI.',
      ],
    },
    roles: [
      {
        company: 'GG Games', role: 'Software Engineer · Culiacán', dates: 'Feb 2024 – Present',
        note: 'Entertainment / IoT-enabled retail. Sole engineer — full ownership of firmware, backend, web and cloud infrastructure.',
        points: [
          'Leading a ground-up rebuild of the platform I originally built in 2017, replacing a fragmented legacy stack with a cloud-native system spanning firmware, backend and web.',
          'Re-architected the IoT control system for the ride fleet on ESP32, rewriting firmware on ESP-IDF rather than Arduino libraries, on a smaller and more resilient PCB built from off-the-shelf components.',
          'Designed and shipped a serverless platform (SvelteKit, AWS Lambda with Middy, Neon PostgreSQL, Drizzle ORM, Clerk) handling per-client revenue splits, fleet inventory across 20+ ride types, eight-role access control and a bilingual public catalogue.',
          'Built automated tenant provisioning with database-per-tenant isolation — a registration webhook stands up a dedicated database and seeds its role accounts — keeping client data fully separated and cutting the cost of onboarding each partner.',
          'Built a mobile-first field inspection workflow: geo-tagged condition reports with photos uploaded straight to S3 via presigned URLs, keeping large uploads off Lambda.',
          'Automated provisioning and deployment with SST and GitHub Actions, with Vitest and Playwright suites gating every change.',
        ],
      },
      {
        company: 'Altimetrik México', role: 'Full-Stack Engineer', dates: 'May 2022 – Oct 2023',
        note: 'Software consulting · fintech, banking, data aggregation.',
        points: [
          'Cut bounce rate from 53% to 31% on a fintech’s React + TypeScript product by rebuilding landing pages, shipping customer-facing features and adding custom animations.',
          'Backend lead on an internal NestJS + GraphQL platform that replaced manual cross-department workflows — API surface, testing configuration and a custom database logging system.',
          'Code reviewer and repository maintainer across multiple TypeScript projects.',
        ],
      },
      {
        company: 'Palermo Entertainment R&D', role: 'Senior Backend Engineer & Project Lead', dates: 'Jun 2021 – May 2022',
        note: 'Casino gaming.',
        points: [
          'Led the greenfield build of “SoFi”, the company’s first in-house software system, delivered on schedule as sole backend engineer (Python/Flask, SQLAlchemy, Celery, PostgreSQL) while managing the frontend team.',
          'Raised new-customer conversion 12% and reduced fraud incidents 20% by turning the platform into an ETL hub that pooled data from multiple sources and surfaced VIP players.',
          'Lifted casino attendance and games played 16% through a redesigned bonus and cash-reward engine.',
          'Owned production infrastructure on DigitalOcean — managed PostgreSQL, Nginx reverse proxy, staging and production, backups — and tuned query performance.',
          'Ran stakeholder interviews and requirements analysis; coached frontend developers and led code review.',
        ],
      },
      {
        company: 'CONNEXA', role: 'Senior Full-Stack Developer (freelance)', dates: 'Feb 2021 – Jun 2021',
        note: 'Information technology.',
        points: [
          'Delivered a greenfield on-premise inventory and quoting system (Svelte 3 + TypeScript, Python/Flask API) on time, from wireframes through client handover.',
          'Reduced inventory data processing from 5 days to under 2 hours with a custom Python indexing pipeline.',
          'Cut RFQ generation from hours to under 20 minutes at 99% quote accuracy by integrating real-time supplier pricing into search.',
        ],
      },
      {
        company: 'GG Games', role: 'Web Developer & Project Lead', dates: 'Jul 2017 – Sep 2019',
        points: [
          'Built the company’s first custom software end to end: Flask/SQLAlchemy REST API, PostgreSQL schema design and a vanilla-JS PWA, deployed on DigitalOcean.',
          'Designed a custom embeddable control PCB from schematic to production, manufactured in China and Mexico, enabling remote enable/disable of every machine in the fleet.',
          'Eliminated employee cash-handling theft and made per-machine revenue auditable for the first time, resolving the company’s primary scaling constraint.',
        ],
      },
    ],
    education: [
      { title: 'Graduate studies, MSc in Computational Sciences', detail: 'TecNM Campus Culiacán · 2019 – 2021' },
      { title: 'BEng, Computer Systems Engineering — Software Development', detail: 'TecNM Campus Culiacán · 2012 – 2017. Graduated with honours. Thesis: GPU-accelerated kNN for forecasting and reconstruction of time series.' },
    ],
    languages: 'Spanish — native · English — professional working proficiency',
  },
};
