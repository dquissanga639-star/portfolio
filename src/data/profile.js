// ─────────────────────────────────────────────────────────────
//  EDITE AQUI OS SEUS DADOS. Todo o site lê deste arquivo.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'DOMINGAS QUISSANGA',
  initials: 'DQ',
  role: 'Full-Stack Developer',
  available: true,
  location: 'Luanda, Angola',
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
  { value: '05', label: 'órbitas concluídas' },
  { value: '15+', label: 'projetos na 42' },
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
    title: 'LIBFT',
    subtitle: 'Biblioteca padrão em C',
    description:
      'Reimplementação da libc do zero: strings, memória, listas encadeadas e manipulação de arquivos. A base de todos os projetos seguintes da Escola 42, com Makefile e testes próprios.',
    tags: ['C', 'Makefile', 'Memória', 'Algoritmos'],
    meta: '42 // C',
    accent: '#5b8cff',
    accent2: '#b98cff',
    link: 'https://github.com/dquissanga639-star',
  },
  {
    id: '02',
    title: 'MINISHELL',
    subtitle: 'Shell Unix em C',
    description:
      'Shell própria com parsing de aspas, pipes, redirecionamentos, variáveis de ambiente, built-ins e tratamento de sinais. Processos, file descriptors e fork/exec na prática.',
    tags: ['C', 'POSIX', 'Processos', 'Shell'],
    meta: '42 // UNIX',
    accent: '#ff5fa2',
    accent2: '#b98cff',
    link: 'https://github.com/dquissanga639-star',
  },
  {
    id: '03',
    title: 'FT_TRANSCENDENCE',
    subtitle: 'Plataforma web full-stack',
    description:
      'Aplicação completa com autenticação, chat em tempo real, jogos e torneios. Projeto final da órbita 5, unindo front-end, API, banco de dados e containers.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSocket'],
    meta: '42 // FULL-STACK',
    accent: '#c7a2ff',
    accent2: '#ff5fa2',
    link: 'https://github.com/dquissanga639-star',
  },
]
