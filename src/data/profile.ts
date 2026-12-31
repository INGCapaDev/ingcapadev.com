import type { Lang } from '@/i18n/ui';

export interface WorkEntry {
  id: string;
  company: string;
  via?: string;
  role: string;
  roleHistory?: string;
  period: string;
  location?: string;
  current?: boolean;
  remote?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  url?: string;
  urlLabel?: string;
}

export type ProjectIconName = 'terminal' | 'wallet' | 'book' | 'cv' | 'graph';

export interface ProjectEntry {
  name: string;
  slug: string;
  description: string;
  icon: ProjectIconName;
  detailSlug?: string;
  live?: boolean;
  url?: string;
  source?: string;
  tags: string[];
}

export interface NowSection {
  label: string;
  items: string[];
}

export interface NowContent {
  updated: string;
  intro: string;
  groups: NowSection[];
}

export interface ProfileContent {
  name: string;
  handle: string;
  email: string;
  timezone: string;
  links: {
    linkedin: string;
    github: string;
    cv: string;
    blog: string;
    ai: string;
    wallet: string;
  };
  work: WorkEntry[];
  projects: ProjectEntry[];
}

const SHARED_LINKS = {
  linkedin: 'https://www.linkedin.com/in/ingcapadev/',
  github: 'https://github.com/ingcapadev',
  cv: 'https://cv.ingcapadev.com',
  blog: 'https://blog.ingcapadev.com',
  ai: 'https://ai.ingcapadev.com',
  wallet: 'https://wallet.ingcapadev.com/',
} as const;

export const readingFacts = [
  { title: 'why we sleep', author: 'matthew walker' },
  { title: 'the shadow of the gods', author: 'john gwynne' },
] as const;

export const tinkeringFacts = [
  {
    en: {
      detail: 'ideas to build my software agency website, devbalo',
      compact: 'devbalo',
    },
    es: {
      detail: 'ideas para construir el sitio web de mi agencia de software, devbalo',
      compact: 'devbalo',
    },
  },
  {
    en: {
      detail: 'learning to build rpg games with go',
      compact: 'go rpgs',
    },
    es: {
      detail: 'aprendiendo a construir juegos rpg con go',
      compact: 'rpgs en go',
    },
  },
] as const;

export const nowGroupLabels = {
  reading: { en: 'reading', es: 'leyendo' },
  tinkering: { en: 'tinkering', es: 'explorando' },
} as const;

const readingItems = readingFacts.map(({ title, author }) => `${title} — ${author}`);

const tinkeringItems: Record<Lang, string[]> = {
  en: tinkeringFacts.map((fact) => fact.en.detail),
  es: tinkeringFacts.map((fact) => fact.es.detail),
};

export const profileByLang: Record<Lang, ProfileContent> = {
  en: {
    name: 'Alvaro Capaceta',
    handle: 'ingcapadev',
    email: 'ingcapadev@gmail.com',
    timezone: 'America/Mazatlan',
    links: SHARED_LINKS,
    work: [
      {
        id: 'pisa',
        company: 'PiSA Farmacéutica',
        via: 'DaCodes',
        role: 'Full-Stack Developer · Agentic Dev',
        period: 'Dec 2026 – now',
        location: 'remote',
        current: true,
        remote: true,
        summary:
          'full-stack developer within the technology team at PiSA Farmacéutica (DaCodes).',
        highlights: [
          'building full-stack web and data systems with agentic development workflows across React, Node.js, PostgreSQL, GCP, and BigQuery.',
        ],
        tags: ['React', 'Node.js', 'BigQuery', 'GCP', 'PostgreSQL'],
      },
      {
        id: 'nutriflex',
        company: 'NutriFlex',
        role: 'Founding Frontend Tech Lead',
        period: 'Dec 2024 – now',
        location: 'remote',
        current: true,
        remote: true,
        url: 'https://app.nutriflex.fit',
        urlLabel: 'app.nutriflex.fit',
        summary:
          'first frontend hire; took the flagship web app from concept to production and led a team of 4 frontend engineers.',
        highlights: [
          'architected a domain-driven (DDD) frontend with React, TypeScript, TanStack Query & Router, Zod, Vite, and Vitest.',
          'built the Figma-backed Tailwind + Storybook design system and established CI/CD, code reviews, and agile standards.',
          'designed the partners, affiliates, and admin portals with Stripe billing, seats, and commissions.',
        ],
        tags: ['React', 'TypeScript', 'DDD', 'TanStack', 'Zod', 'Tailwind', 'Vite'],
      },
      {
        id: 'voltz',
        company: 'Voltz',
        role: 'Lead Growth Software Engineer',
        roleHistory: 'Lead Growth Software Engineer (2025–2026) · Full-Stack Developer (2023–2025)',
        period: '2023 – 2026',
        location: 'remote',
        current: false,
        remote: true,
        summary:
          'led technical growth strategy and full-stack commerce systems for Mexico’s electrical materials marketplace.',
        highlights: [
          'built an experimentation framework driving +15% conversion, +25% feature adoption, and +$120k/yr in revenue while cutting $10k/yr in ops.',
          'automated 20+ manual workflows across sales, logistics, and finance (~15 hrs/week saved, +30% efficiency).',
          'architected AI-powered recommendations (+8% AOV), redesigned checkout & quoting flows, and scaled Firebase + analytics APIs.',
        ],
        tags: ['React', 'TypeScript', 'Hono', 'Firebase', 'AI', 'Growth'],
      },
      {
        id: 'luthor',
        company: 'Luthor Solutions',
        role: 'Web Developer',
        period: '2023 – 2025',
        location: 'remote',
        current: false,
        remote: true,
        summary:
          'end-to-end backend APIs, microservices, and client web apps across a diverse agency portfolio.',
        highlights: [
          'built NestJS APIs and microservices (auth, email, reporting) across Neo4j, SQL, Firebase, and SQLite (+15% response speed).',
          'shipped Cloudflare R2 storage, analytics tracking, and responsive React, Next.js & Tailwind apps from Figma (+25% engagement).',
        ],
        tags: ['NestJS', 'Neo4j', 'Cloudflare R2', 'React', 'Next.js'],
      },
    ],
    projects: [
      {
        name: 'INGCapaDev AI Workflow',
        slug: 'ai.ingcapadev.com',
        description:
          'human-in-the-loop ai workflow for opencode: collaborative plans, small verifiable tasks, and two-angle review.',
        icon: 'terminal',
        live: true,
        url: 'https://ai.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/ingcapadev-ai-workflow',
        tags: ['OpenCode', 'AI Harness', 'Astro', 'Tailwind'],
      },
      {
        name: 'Capa Wallet',
        slug: 'wallet.ingcapadev.com',
        description:
          'browser wallet to share bank transfer details in one tap, with a 3d card carousel, card flip, and keyboard controls.',
        icon: 'wallet',
        live: true,
        url: 'https://wallet.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/capa-wallet',
        tags: ['React', 'TypeScript', 'Motion', 'Tailwind'],
      },
      {
        name: 'Personal Blog',
        slug: 'blog.ingcapadev.com',
        description:
          'bilingual astro blog on backend craft, ai workflows, and what i learn. static, rss, 100/100 lighthouse.',
        icon: 'book',
        live: true,
        url: 'https://blog.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/my-blog',
        tags: ['Astro', 'RSS', 'EN / ES', 'PWA'],
      },
      {
        name: 'Minimalist CV',
        slug: 'cv.ingcapadev.com',
        description:
          'print-first bilingual resume with command palette, keyboard shortcuts, and clean pdf export.',
        icon: 'cv',
        live: true,
        url: 'https://cv.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/minimalist-resume',
        tags: ['Astro', 'Print CSS', 'Keyboard'],
      },
      {
        name: 'Aura Series API',
        slug: 'private api',
        description:
          'backend api for a social series platform: graph recommendations, search, auth, and transactional email.',
        icon: 'graph',
        detailSlug: 'aura-series',
        live: false,
        tags: ['NestJS', 'Neo4j', 'Auth'],
      },
    ],
  },
  es: {
    name: 'Alvaro Capaceta',
    handle: 'ingcapadev',
    email: 'ingcapadev@gmail.com',
    timezone: 'America/Mazatlan',
    links: {
      ...SHARED_LINKS,
      blog: 'https://blog.ingcapadev.com/es',
      cv: 'https://cv.ingcapadev.com/es',
    },
    work: [
      {
        id: 'pisa',
        company: 'PiSA Farmacéutica',
        via: 'DaCodes',
        role: 'Full-Stack Developer · Dev Agéntico',
        period: 'Dic 2026 – actual',
        location: 'remoto',
        current: true,
        remote: true,
        summary:
          'desarrollador full-stack en el equipo de tecnología de PiSA Farmacéutica (DaCodes).',
        highlights: [
          'construyendo sistemas web y de datos con flujos de desarrollo agéntico sobre React, Node.js, PostgreSQL, GCP y BigQuery.',
        ],
        tags: ['React', 'Node.js', 'BigQuery', 'GCP', 'PostgreSQL'],
      },
      {
        id: 'nutriflex',
        company: 'NutriFlex',
        role: 'Founding Frontend Tech Lead',
        period: 'Dic 2024 – actual',
        location: 'remoto',
        current: true,
        remote: true,
        url: 'https://app.nutriflex.fit',
        urlLabel: 'app.nutriflex.fit',
        summary:
          'primer ingeniero frontend; llevé la aplicación web principal de concepto a producción liderando un equipo de 4 ingenieros frontend.',
        highlights: [
          'arquitectura frontend basada en DDD con React, TypeScript, TanStack Query & Router, Zod, Vite y Vitest.',
          'creación del design system en Tailwind + Storybook alineado a Figma, junto con CI/CD y estándares de ingeniería.',
          'diseño de portales de partners, afiliados y administración con Stripe, seats y comisiones.',
        ],
        tags: ['React', 'TypeScript', 'DDD', 'TanStack', 'Zod', 'Tailwind', 'Vite'],
      },
      {
        id: 'voltz',
        company: 'Voltz',
        role: 'Lead Growth Software Engineer',
        roleHistory: 'Lead Growth Software Engineer (2025–2026) · Full-Stack Developer (2023–2025)',
        period: '2023 – 2026',
        location: 'remoto',
        current: false,
        remote: true,
        summary:
          'lideré la estrategia técnica de growth y sistemas full-stack de e-commerce para el marketplace de material eléctrico.',
        highlights: [
          'framework de experimentación que impulsó +15% conversión, +25% adopción y +$120k USD/año en ingresos, reduciendo $10k/año en costos.',
          'automatización de 20+ procesos manuales en ventas, logística y finanzas (~15 hrs/semana ahorradas, +30% eficiencia).',
          'recomendaciones con IA (+8% ticket promedio), rediseño de checkout y cotizador, y APIs de analítica sobre Firebase y Hono.',
        ],
        tags: ['React', 'TypeScript', 'Hono', 'Firebase', 'AI', 'Growth'],
      },
      {
        id: 'luthor',
        company: 'Luthor Solutions',
        role: 'Web Developer',
        period: '2023 – 2025',
        location: 'remoto',
        current: false,
        remote: true,
        summary:
          'desarrollo end-to-end de APIs, microservicios y aplicaciones web a medida para clientes de agencia.',
        highlights: [
          'APIs y microservicios en NestJS (auth, correo, reportes) con Neo4j, SQL, Firebase y SQLite (+15% velocidad de respuesta).',
          'almacenamiento en Cloudflare R2, analítica y frontends responsivos en React, Next.js y Tailwind desde Figma (+25% engagement).',
        ],
        tags: ['NestJS', 'Neo4j', 'Cloudflare R2', 'React', 'Next.js'],
      },
    ],
    projects: [
      {
        name: 'INGCapaDev AI Workflow',
        slug: 'ai.ingcapadev.com',
        description:
          'flujo de ia con control humano para opencode: planes claros, tareas pequeñas verificables y revisión en dos ángulos.',
        icon: 'terminal',
        live: true,
        url: 'https://ai.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/ingcapadev-ai-workflow',
        tags: ['OpenCode', 'AI Harness', 'Astro', 'Tailwind'],
      },
      {
        name: 'Capa Wallet',
        slug: 'wallet.ingcapadev.com',
        description:
          'billetera web para compartir datos bancarios en un toque, con carrusel 3d, giro de tarjeta y atajos de teclado.',
        icon: 'wallet',
        live: true,
        url: 'https://wallet.ingcapadev.com/',
        source: 'https://github.com/INGCapaDev/capa-wallet',
        tags: ['React', 'TypeScript', 'Motion', 'Tailwind'],
      },
      {
        name: 'Blog Personal',
        slug: 'blog.ingcapadev.com',
        description:
          'blog bilingüe en astro sobre backend, flujos con ia y lo que aprendo. estático, rss y 100/100 en lighthouse.',
        icon: 'book',
        live: true,
        url: 'https://blog.ingcapadev.com/es',
        source: 'https://github.com/INGCapaDev/my-blog',
        tags: ['Astro', 'RSS', 'EN / ES', 'PWA'],
      },
      {
        name: 'CV Minimalista',
        slug: 'cv.ingcapadev.com',
        description:
          'currículum bilingüe pensado para imprimir, con paleta de comandos, atajos y exportación limpia a pdf.',
        icon: 'cv',
        live: true,
        url: 'https://cv.ingcapadev.com/es',
        source: 'https://github.com/INGCapaDev/minimalist-resume',
        tags: ['Astro', 'Print CSS', 'Teclado'],
      },
      {
        name: 'Aura Series API',
        slug: 'api privada',
        description:
          'api backend para una plataforma social de series: recomendaciones con grafos, búsqueda, auth y correo.',
        icon: 'graph',
        detailSlug: 'aura-series',
        live: false,
        tags: ['NestJS', 'Neo4j', 'Auth'],
      },
    ],
  },
};

export const nowByLang: Record<Lang, NowContent> = {
  en: {
    updated: 'dec 2026',
    intro: 'a quiet snapshot of what i am focused on right now, inspired by nownownow.com.',
    groups: [
      {
        label: 'building',
        items: [
          'full-stack & agentic systems at PiSA Farmacéutica',
          'NutriFlex app as founding tech lead',
          'refining INGCapaDev AI Workflow',
        ],
      },
      {
        label: nowGroupLabels.reading.en,
        items: readingItems,
      },
      {
        label: 'playing',
        items: ['pokémon pokopia', 'gta vi'],
      },
      {
        label: nowGroupLabels.tinkering.en,
        items: tinkeringItems.en,
      },
      {
        label: 'watching',
        items: ['black clover', 'dr. house'],
      },
    ],
  },
  es: {
    updated: 'dic 2026',
    intro: 'un vistazo tranquilo a lo que estoy enfocado ahora mismo, inspirado en nownownow.com.',
    groups: [
      {
        label: 'construyendo',
        items: [
          'sistemas full-stack y agénticos en PiSA Farmacéutica',
          'app de NutriFlex como founding tech lead',
          'refinando INGCapaDev AI Workflow',
        ],
      },
      {
        label: nowGroupLabels.reading.es,
        items: readingItems,
      },
      {
        label: 'jugando',
        items: ['pokémon pokopia', 'gta vi'],
      },
      {
        label: nowGroupLabels.tinkering.es,
        items: tinkeringItems.es,
      },
      {
        label: 'viendo',
        items: ['black clover', 'dr. house'],
      },
    ],
  },
};
