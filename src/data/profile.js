// ─────────────────────────────────────────────────────────────
//  EDITE AQUI OS SEUS DADOS. Todo o site lê deste arquivo.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'DOMINGAS QUISSANGA',
  initials: 'DQ',
  role: 'Full-Stack Developer',
  available: true,
  location: 'Angola',
  email: 'dquissanga639@gmail.com',
  tagline:
    'Do shader ao servidor: construo produtos digitais rápidos, imersivos e feitos para durar. Na Escola 42, concluí todos os projetos da órbita 1 à órbita 5 — engenharia de produto, tempo real e performance obsessiva.',
  socials: [
    { label: 'GitHub', handle: '@dquissanga639-star', href: 'https://github.com/dquissanga639-star', external: true },
    { label: 'LinkedIn', handle: '/in/domingas-quissanga', href: 'https://www.linkedin.com/in/domingas-quissanga-b2448b257/', external: true },
    { label: 'Email', handle: 'dquissanga639@gmail.com', href: 'mailto:dquissanga639@gmail.com', external: false },
  ],
}

export const stats = [
  { value: '05+', label: 'anos de código' },
  { value: '40+', label: 'projetos entregues' },
  { value: '∞', label: 'café consumido' },
]

export const skills = [
  {
    title: 'Front-end',
    tag: 'interface',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Three.js / WebGL', level: 82 },
      { name: 'CSS / Motion', level: 88 },
    ],
  },
  {
    title: 'Back-end',
    tag: 'engine',
    items: [
      { name: 'Node.js', level: 92 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Python / FastAPI', level: 76 },
      { name: 'Docker / AWS', level: 78 },
    ],
  },
  {
    title: 'Ferramentas',
    tag: 'toolkit',
    items: [
      { name: 'Git / CI-CD', level: 90 },
      { name: 'Vite / Turbopack', level: 86 },
      { name: 'Figma', level: 74 },
      { name: 'Linux', level: 80 },
    ],
  },
]

export const tools = [
  'GraphQL',
  'Redis',
  'Prisma',
  'Tailwind',
  'Framer Motion',
  'Blender',
  'Vitest',
  'Playwright',
  'Vercel',
]

export const projects = [
  {
    id: '01',
    title: 'ORBITAL',
    subtitle: 'Analytics em tempo real',
    description:
      'Plataforma SaaS que processa milhões de eventos por dia com dashboards colaborativos e streaming via WebSocket. Arquitetura orientada a eventos com latência abaixo de 80ms.',
    tags: ['React', 'Node.js', 'WebSocket', 'PostgreSQL'],
    meta: 'SAAS // DATA',
    accent: '#5b8cff',
    accent2: '#b98cff',
    link: 'https://github.com/seu-usuario/orbital',
  },
  {
    id: '02',
    title: 'NEONMART',
    subtitle: 'Headless commerce',
    description:
      'E-commerce headless com checkout otimizado, vitrine 3D e CMS customizado. +38% de conversão no primeiro trimestre após o redesign.',
    tags: ['Next.js', 'Stripe', 'Three.js', 'Sanity'],
    meta: 'RETAIL // 3D',
    accent: '#ff5fa2',
    accent2: '#b98cff',
    link: 'https://github.com/seu-usuario/neonmart',
  },
  {
    id: '03',
    title: 'SYNTH.AI',
    subtitle: 'Geração musical com IA',
    description:
      'Interface generativa que transforma prompts em faixas e visualiza o áudio em tempo real com shaders customizados e análise FFT no navegador.',
    tags: ['TypeScript', 'Python', 'FastAPI', 'WebGL'],
    meta: 'AI // AUDIO',
    accent: '#c7a2ff',
    accent2: '#ff5fa2',
    link: 'https://github.com/seu-usuario/synth-ai',
  },
]
