// Contenido en español para glenn.dellarocca.mx/es/ — edita aquí y luego ejecuta `node scripts/build.mjs`.
export default {
  lang: 'es',
  path: '/es/',
  altLang: { code: 'en', label: 'EN', path: '/', name: 'English' },
  meta: {
    title: 'Glenn Della Rocca — Ingeniero Full-Stack Senior · Nube y Embebidos',
    description:
      'Ingeniero full-stack senior en Culiacán, México. AWS serverless, Postgres, Astro/Svelte y React, y firmware para ESP32 — de la nube a la máquina.',
  },
  ui: {
    skip: 'Saltar al contenido',
    nav: { work: 'Proyectos', experience: 'Experiencia', skills: 'Habilidades', contact: 'Contacto' },
    language: 'Idioma',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    cv: 'CV (PDF)',
    cvFile: '/cv/Glenn_Della_Rocca_CV_ES.pdf',
    present: 'Presente',
  },
  hero: {
    eyebrow: 'Ingeniero Full-Stack Senior · Nube y Embebidos',
    h1a: 'De la nube',
    h1b: 'a la máquina.',
    lede:
      'Llevo productos del repositorio vacío a generar ingresos: esquemas en Postgres, AWS serverless, front ends en Astro/Svelte y React, y firmware para ESP32. Muchas veces el primer y único ingeniero en sistemas que se volvieron infraestructura central.',
    ctaPrimary: 'Ver experiencia',
    ctaSecondary: 'Contáctame',
    where: 'Culiacán, Sinaloa, México · Disponible remoto (EE. UU. / Canadá / México)',
    stackLabel: 'Las capas que domino: nube e infraestructura, backend y datos, web, y firmware y PCB.',
    top: 'nube',
    bottom: 'máquina',
  },
  stats: [
    { big: '2017', label: 'construyendo software en producción desde' },
    { big: '7 semanas', label: 'del repositorio vacío a producción (BeyondFit)' },
    { big: '53% → 31%', label: 'tasa de rebote en un producto fintech' },
    { big: '5 días → 2 horas', label: 'procesamiento de inventario con indexación propia' },
  ],
  statsLabel: 'Resultados',
  featured: {
    eyebrow: 'Proyecto destacado',
    title: 'GG Games — plataforma de la flota',
    role: 'Ingeniero de Software · único ingeniero',
    dates: 'Feb 2024 – Presente',
    lede:
      'La plataforma de la flota de juegos que construí en 2017, ahora reconstruida desde cero: firmware, backend serverless y web, de principio a fin.',
    points: [
      'Rediseñé el control IoT de la flota sobre ESP32, con firmware en ESP-IDF y una PCB más pequeña y resistente con componentes comerciales.',
      'Plataforma serverless con reparto de comisiones por cliente, más de 20 tipos de juegos, ocho roles y un catálogo público bilingüe.',
      'Aislamiento con una base de datos por inquilino: un webhook de registro crea la base dedicada y siembra sus cuentas por rol.',
      'Inspección en campo mobile-first: reportes geoetiquetados con fotos que suben directo a S3, sin pasar por Lambda.',
    ],
    tech: ['ESP32 · ESP-IDF', 'SvelteKit', 'Lambda + Middy', 'Neon', 'Drizzle', 'Clerk', 'S3', 'SST', 'Vitest', 'Playwright'],
    diagram: {
      label:
        'Arquitectura de GG Games: el personal de campo y los nuevos socios llegan a una app SvelteKit en Lambda; un webhook de registro crea una base Neon Postgres por inquilino; las fotos se suben directo a S3 con URLs prefirmadas; la flota usa controladores ESP32 sobre una PCB propia.',
      field: 'personal de campo · celular',
      partner: 'registro de nuevo socio',
      app: 'SvelteKit en λ · Middy · Clerk',
      webhook: 'webhook de registro → aprovisiona',
      db: 'una base de datos por inquilino',
      s3: 'fotos → S3 con URL prefirmada (sin pasar por Lambda)',
      fleet: 'flota de juegos · ESP32 · ESP-IDF · PCB propia',
      caption:
        'Los datos de cada socio quedan totalmente separados; las cargas grandes nunca tocan Lambda. Aprovisionado con SST y GitHub Actions.',
    },
  },
  experience: {
    eyebrow: 'Experiencia',
    title: 'Dónde he construido',
    filterLabel: 'Filtrar experiencia por área',
    filters: { all: 'Todo', cloud: 'Nube', backend: 'Backend', frontend: 'Frontend', embedded: 'Embebidos', lead: 'Liderazgo' },
    showing: 'Mostrando roles de',
  },
  roles: [
    {
      company: 'BeyondFit',
      sector: 'SaaS de nutrición y coaching · proyecto propio',
      role: 'Fundador y único ingeniero',
      dates: 'Jun 2026 – Presente',
      tags: ['cloud', 'backend', 'frontend', 'lead'],
      points: [
        'Plataforma en español en producción en siete semanas: monorepo pnpm, ocho Lambdas, Astro SSR, Svelte 5, Hono y Neon Postgres con SST.',
        'Un solo router de CloudFront con Lambdas por ruta vía Function URL: mismo origen por diseño, sin CORS.',
        'Bases de prueba efímeras: cada corrida de Playwright bifurca una rama de Neon y la destruye al terminar.',
      ],
      tech: ['Astro SSR', 'Svelte 5', 'Hono', 'Neon', 'CloudFront', 'SST', 'Playwright'],
      link: { href: 'https://beyond-fit.dellarocca.mx', label: 'beyond-fit.dellarocca.mx' },
    },
    {
      company: 'GG Games',
      sector: 'Entretenimiento / retail con IoT · Culiacán',
      role: 'Ingeniero de Software — único ingeniero',
      dates: 'Feb 2024 – Presente',
      tags: ['embedded', 'cloud', 'backend', 'frontend', 'lead'],
      points: [
        'Lidero la reconstrucción desde cero de la plataforma que construí en 2017 (ver proyecto destacado).',
        'Automaticé aprovisionamiento y despliegue con SST y GitHub Actions; Vitest y Playwright validan cada cambio.',
      ],
      tech: ['ESP32 · ESP-IDF', 'SvelteKit', 'Lambda + Middy', 'Neon', 'SST'],
    },
    {
      company: 'Altimetrik México',
      sector: 'Consultoría · fintech y banca',
      role: 'Ingeniero Full-Stack',
      dates: 'May 2022 – Oct 2023',
      tags: ['frontend', 'backend'],
      points: [
        'Reduje la tasa de rebote de 53% a 31% en un producto fintech en React + TypeScript.',
        'Líder de backend en una plataforma interna NestJS + GraphQL que sustituyó flujos manuales entre departamentos.',
      ],
      tech: ['React', 'TypeScript', 'NestJS', 'GraphQL'],
    },
    {
      company: 'Palermo Entertainment R&D',
      sector: 'Juegos de casino',
      role: 'Ingeniero Backend Senior y Líder de Proyecto',
      dates: 'Jun 2021 – May 2022',
      tags: ['backend', 'cloud', 'lead'],
      points: [
        'Lideré “SoFi”, el primer sistema interno de la empresa, como único ingeniero de backend mientras gestionaba al equipo de frontend.',
        '+12% conversión de nuevos clientes y −20% incidentes de fraude con un hub ETL que expuso a los jugadores VIP.',
        '+16% asistencia y partidas jugadas con un motor rediseñado de bonos y recompensas.',
      ],
      tech: ['Python / Flask', 'SQLAlchemy', 'Celery', 'PostgreSQL', 'Nginx', 'DigitalOcean'],
    },
    {
      company: 'CONNEXA',
      sector: 'Proyecto independiente · TI',
      role: 'Desarrollador Full-Stack Senior',
      dates: 'Feb 2021 – Jun 2021',
      tags: ['frontend', 'backend'],
      points: [
        'Procesamiento de inventario de 5 días a menos de 2 horas con una canalización de indexación propia en Python.',
        'Cotizaciones de horas a menos de 20 minutos, con 99% de exactitud.',
      ],
      tech: ['Svelte 3', 'TypeScript', 'Python / Flask'],
    },
    {
      company: 'GG Games',
      sector: 'Entretenimiento / retail con IoT · Culiacán',
      role: 'Desarrollador Web y Líder de Proyecto',
      dates: 'Jul 2017 – Sep 2019',
      tags: ['embedded', 'backend', 'frontend', 'lead'],
      points: [
        'Primer software a medida de la empresa: API en Flask, esquema en PostgreSQL y una PWA en JavaScript puro.',
        'PCB de control a medida, del esquemático a producción, para habilitar y deshabilitar cada máquina a distancia.',
        'Eliminé el robo en el manejo de efectivo e hice auditable por primera vez el ingreso de cada máquina.',
      ],
      tech: ['Flask', 'PostgreSQL', 'PWA', 'Diseño de PCB', 'DigitalOcean'],
    },
  ],
  skills: {
    eyebrow: 'Herramientas',
    title: 'Competencias técnicas',
    groups: [
      { name: 'Lenguajes', items: 'TypeScript, JavaScript (ES6+), Python, SQL' },
      { name: 'Frontend', items: 'Astro, Svelte 5, SvelteKit, React, Tailwind CSS, SCSS/SASS, Storybook, sistemas de diseño' },
      { name: 'Backend', items: 'Node.js, Hono, NestJS, Express, Flask, APIs REST y GraphQL, Zod, Celery' },
      { name: 'Datos', items: 'PostgreSQL y Neon, MySQL, MongoDB, DynamoDB, Drizzle ORM, TypeORM, SQLAlchemy' },
      { name: 'Nube y DevOps', items: 'AWS (Lambda, CloudFront, API Gateway, S3, EC2, ECS), SST / Pulumi (IaC), GitHub Actions, CI/CD, DigitalOcean, Nginx, Linux y Bash' },
      { name: 'Calidad y Seguridad', items: 'Vitest, Playwright, regresión visual con Chromatic, entornos de prueba efímeros, RBAC y autorización por claims de sesión, Clerk, verificación de firmas en webhooks' },
      { name: 'Embebidos e IoT', items: 'ESP32 / Espressif, C embebido, firmware a medida, diseño de PCB, integración hardware–nube' },
      { name: 'Práctica', items: 'Arquitectura de sistemas y ADRs, liderazgo técnico, revisión de código, Agile/Scrum, Jira, Figma' },
    ],
    eduTitle: 'Formación',
    education: [
      'Ingeniería en Sistemas Computacionales — TecNM Campus Culiacán, 2012–2017. Titulado con mención honorífica; tesis sobre kNN acelerado por GPU para series de tiempo.',
      'Estudios de posgrado, Maestría en Ciencias de la Computación — TecNM Campus Culiacán, 2019–2021.',
    ],
    langTitle: 'Idiomas',
    languages: 'Español — nativo · Inglés — C2 (MCER), certificado por EF SET',
  },
  contact: {
    title: '¿Tienes un sistema que necesita dueño?',
    body: 'Abierto a roles senior, staff y founding engineer — remoto para EE. UU., Canadá y México, o híbrido en Culiacán.',
    copyright: '© 2026 Glenn Della Rocca · glenn.dellarocca.mx',
  },

  // ——— CV impreso (se muestra al imprimir / Guardar como PDF) ———
  print: {
    name: 'Glenn Della Rocca Suasnavar',
    title: 'Ingeniero de Software Full-Stack Senior · Arquitectura en la Nube y Sistemas Embebidos',
    contact: ['glenn@dellarocca.mx', 'linkedin.com/in/gledros · github.com/Gledros', 'Culiacán, México · remoto (EE. UU. / Canadá / México)'],
    summary:
      'Ingeniero full-stack que desarrolla software en producción desde 2017, llevando productos desde el repositorio vacío hasta generar ingresos: esquemas en Postgres, infraestructura serverless en AWS, front ends en Astro/Svelte y React, y firmware para ESP32. De forma recurrente he sido el primer y muchas veces el único ingeniero en sistemas construidos desde cero que terminaron siendo la infraestructura operativa central de sus empresas, en fintech, banca, casinos y retail con IoT. Asumo la arquitectura y la entrega de principio a fin, documento las decisiones y aplico estándares de equipo incluso trabajando solo.',
    h: {
      skills: 'Competencias técnicas',
      project: 'Proyecto destacado',
      experience: 'Experiencia profesional',
      education: 'Formación académica',
      languages: 'Idiomas',
    },
    project: {
      name: 'BeyondFit',
      role: 'Fundador y Único Ingeniero · beyond-fit.dellarocca.mx',
      dates: 'Jun 2026 – Presente',
      points: [
        'Diseñé, construí y lancé en solitario una plataforma de nutrición y coaching en español, llegando a producción en siete semanas: un monorepo pnpm de cuatro paquetes con ocho Lambdas en AWS, Astro SSR, islas de Svelte 5, APIs en Hono y Neon Postgres, con toda la infraestructura como código en SST.',
        'Diseñé una topología con un solo Router de CloudFront donde la Lambda de SSR actúa como origen catch-all y cada Lambda de API se conecta en una ruta disjunta vía Function URL: mismo origen por diseño, sin CORS, y con cold starts, memoria, concurrencia y secretos de mínimo privilegio independientes por función.',
        'Implementé un modelo de autorización de tres roles (admin / coach / member) resuelto a partir de claims de sesión verificados y nunca del payload de la petición, con guardas a nivel de ruta y defensas explícitas contra IDOR.',
        'Desarrollé bases de datos de prueba efímeras por ejecución: Playwright bifurca una rama nueva de Neon desde una baseline de solo esquema, la siembra y la destruye con limpieza a prueba de fugas.',
        'Construí un buscador de ingredientes bilingüe e insensible a acentos sobre ~8,200 alimentos del USDA FoodData Central; apliqué estándares de equipo trabajando solo: cinco ADR, glosarios de dominio, un sistema de 52 primitivos regido por tokens de diseño y controles de pruebas unitarias, E2E y regresión visual en CI.',
      ],
    },
    roles: [
      {
        company: 'GG Games', role: 'Ingeniero de Software · Culiacán', dates: 'Feb 2024 – Presente',
        note: 'Entretenimiento / retail con IoT. Único ingeniero: responsable total del firmware, backend, web e infraestructura en la nube.',
        points: [
          'Lidero la reconstrucción desde cero de la plataforma que yo mismo desarrollé en 2017, reemplazando un stack heredado y fragmentado por un sistema cloud-native que abarca firmware, backend y web.',
          'Rediseñé el sistema de control IoT de la flota de juegos mecánicos infantiles sobre ESP32, reescribiendo el firmware en ESP-IDF en lugar de librerías de Arduino, sobre una PCB más pequeña y resistente construida con componentes comerciales.',
          'Diseñé y lancé una plataforma serverless (SvelteKit, AWS Lambda con Middy, Neon PostgreSQL, Drizzle ORM, Clerk) que gestiona el reparto de comisiones por cliente, inventario de más de 20 tipos de juegos, control de acceso con ocho roles y un catálogo público bilingüe.',
          'Implementé aprovisionamiento automático de inquilinos con una base de datos por cliente: un webhook de registro crea la base dedicada y siembra sus cuentas por rol, manteniendo los datos de cada cliente totalmente separados.',
          'Desarrollé un flujo de inspección en campo mobile-first: reportes con geoetiquetado y fotos subidas directamente a S3 mediante URLs prefirmadas, manteniendo las cargas grandes fuera de Lambda.',
          'Automaticé el aprovisionamiento y despliegue con SST y GitHub Actions, con suites de Vitest y Playwright que validan cada cambio.',
        ],
      },
      {
        company: 'Altimetrik México', role: 'Ingeniero Full-Stack', dates: 'May 2022 – Oct 2023',
        note: 'Consultoría de software · fintech, banca y agregación de datos.',
        points: [
          'Reduje la tasa de rebote del 53% al 31% en un producto fintech en React + TypeScript, reconstruyendo las landing pages, entregando funcionalidades de cara al cliente y añadiendo animaciones a medida.',
          'Líder de backend en una plataforma interna con NestJS + GraphQL que sustituyó flujos manuales entre departamentos: superficie de la API, configuración de pruebas y un sistema propio de logging en base de datos.',
          'Revisor de código y responsable de repositorios en varios proyectos TypeScript.',
        ],
      },
      {
        company: 'Palermo Entertainment R&D', role: 'Ingeniero Backend Senior y Líder de Proyecto', dates: 'Jun 2021 – May 2022',
        note: 'Juegos de casino.',
        points: [
          'Lideré la construcción desde cero de “SoFi”, el primer sistema interno de la empresa, entregado en tiempo como único ingeniero de backend (Python/Flask, SQLAlchemy, Celery, PostgreSQL) mientras gestionaba al equipo de frontend.',
          'Aumenté la conversión de nuevos clientes 12% y reduje los incidentes de fraude 20% al convertir la plataforma en un hub ETL que consolidaba datos de múltiples fuentes y expuso por primera vez a los jugadores VIP.',
          'Incrementé la asistencia al casino y las partidas jugadas 16% mediante un motor rediseñado de bonos y recompensas en efectivo.',
          'Me hice cargo de la infraestructura de producción en DigitalOcean — PostgreSQL gestionado, proxy inverso con Nginx, staging y producción, respaldos — y optimicé el rendimiento de las consultas.',
          'Realicé entrevistas con directivos y análisis de requerimientos; capacité a los desarrolladores de frontend y lideré la revisión de código.',
        ],
      },
      {
        company: 'CONNEXA', role: 'Desarrollador Full-Stack Senior (independiente)', dates: 'Feb 2021 – Jun 2021',
        note: 'Tecnologías de la información.',
        points: [
          'Entregué en tiempo un sistema on-premise de inventario y cotizaciones desarrollado desde cero (Svelte 3 + TypeScript, API en Python/Flask), desde los wireframes hasta la entrega al cliente.',
          'Reduje el procesamiento de datos de inventario de 5 días a menos de 2 horas con una canalización de indexación propia en Python.',
          'Bajé la generación de cotizaciones de horas a menos de 20 minutos con 99% de exactitud integrando precios de proveedores en tiempo real en la búsqueda.',
        ],
      },
      {
        company: 'GG Games', role: 'Desarrollador Web y Líder de Proyecto', dates: 'Jul 2017 – Sep 2019',
        points: [
          'Construí el primer software a medida de la empresa de principio a fin: API REST en Flask/SQLAlchemy, diseño del esquema en PostgreSQL y una PWA en JavaScript puro, desplegada en DigitalOcean.',
          'Diseñé una PCB de control embebida a medida, desde el esquemático hasta producción, fabricada en China y México, permitiendo habilitar y deshabilitar remotamente cada máquina de la flota.',
          'Eliminé el robo interno en el manejo de efectivo e hice auditable por primera vez el ingreso de cada máquina, resolviendo la principal restricción de crecimiento de la empresa.',
        ],
      },
    ],
    education: [
      { title: 'Estudios de posgrado, Maestría en Ciencias de la Computación', detail: 'TecNM Campus Culiacán · 2019 – 2021' },
      { title: 'Ingeniería en Sistemas Computacionales — Desarrollo de Software', detail: 'TecNM Campus Culiacán · 2012 – 2017. Titulado con mención honorífica. Tesis: kNN acelerado por GPU para pronóstico y reconstrucción de series de tiempo.' },
    ],
    languages: 'Español — nativo · Inglés — C2 (MCER), certificado por EF SET',
  },
};
