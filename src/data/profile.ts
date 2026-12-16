export interface SocialLink {
  id: string;
  label: string;
  short: string;
  handle: string;
  url: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: 'work' | 'backend' | 'fullstack' | 'mobile';
  year: string;
  role: string;
  stack: string[];
  badge: string;
  status: string;
  summary: string;
  highlights: string[];
  repoUrl?: string;
  cloneCmd?: string;
  asciiArt: string[];
}

export interface CtfRecord {
  id: string;
  slug: string;
  event: string;
  year: string;
  dateTag: string;
  place: string;
  placeNum?: number;
  ctfPoints?: string;
  ratingPoints?: string;
  categories: string[];
  kind: 'ctftime' | 'local' | 'award';
  team: string;
  url?: string;
  summary: string;
  notes: string[];
}

export interface OsuPlay {
  rank: number;
  title: string;
  artist: string;
  difficulty: string;
  mods: string[];
  grade: 'SH' | 'S' | 'A';
  accuracy: string;
  pp: number;
  weightedPp: number;
  weightPct: number;
  url: string;
}

export interface TimelineBar {
  id: string;
  label: string;
  period: string;
  role: string;
  /** Exact 2026 calendar placement on a 12-month (0.0..12.0) scale */
  startCol: number;
  endCol: number;
  /** Duration in days for visual width floor & tooltip clarity */
  days: number;
  lane: 0 | 1 | 2 | 3 | 4 | 5;
  /** Side to anchor label outside narrow 1–3 day bars so text never clips */
  labelSide: 'left' | 'right';
  tone: 'accent' | 'gold' | 'jade' | 'azure';
  targetRoute: 'about' | 'projects' | 'ctf' | 'osu';
  url?: string;
  detail: string;
}

export const PROFILE = {
  handle: 'LovterrSH',
  realName: 'Rifqi Kamaluddin',
  ctfAlias: 'Lovter',
  discord: 'lovterrsh',
  email: 'rifqikamaluddin11@gmail.com',
  location: 'Indonesia',
  timezone: 'ID // UTC+7',
  coordinates: 'INDONESIA // UTC+7',
  avatar: '/avatar.png?v=2',
  company: 'CodeLabs Indonesia',
  headline: 'Backend Engineer · CTF Player · osu!mania 4K',
  shortRole: 'Backend Engineer (occasionally Full-Stack)',
  employmentStatus: 'Currently Working @ CodeLabs Indonesia — Backend Engineer',
  education: 'SMKN 24 Jakarta — Software Engineering Alumni',
  osEnv: 'Arch Linux · Hyprland · fish',
  bio:
    'Backend engineer at CodeLabs Indonesia working with Go, TypeScript, and PHP — with occasional full-stack builds. Plays CTF with kumapens (#14 ID) and osu!mania 4K.',
};

export const SOCIALS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    short: 'GH',
    handle: '@LovterrSH',
    url: 'https://github.com/LovterrSH',
    note: '10 public repositories · Go, TypeScript, Kotlin, Dart',
  },
  {
    id: 'ctftime',
    label: 'CTFtime',
    short: 'CTF',
    handle: 'Lovter @ kumapens',
    url: 'https://ctftime.org/team/305909',
    note: '2026 Rank #14 Indonesia · #515 Global · 173.097 pts',
  },
  {
    id: 'osu',
    label: 'osu!mania 4K',
    short: 'OSU',
    handle: 'Rifqi Kamluddin (#26515778)',
    url: 'https://osu.ppy.sh/users/26515778',
    note: '#5,097 Global · #152 ID · 11,061 pp · 96.92% acc',
  },
  {
    id: 'roblox',
    label: 'Roblox',
    short: 'RBX',
    handle: 'Lovter (@bang_nicee)',
    url: 'https://www.roblox.com/users/1991932798/profile',
    note: '46 friends · 3 followers · 12 following · ID #1991932798',
  },
];

export const ROBLOX_PROFILE = {
  userId: '1991932798',
  displayName: 'Lovter',
  username: '@bang_nicee',
  url: 'https://www.roblox.com/users/1991932798/profile',
  headshotUrl:
    'https://tr.rbxcdn.com/30DAY-AvatarHeadshot-2194730EF0BA606DECE8B335BE7D2AC4-Png/150/150/AvatarHeadshot/Webp/noFilter',
  friends: 46,
  followers: 3,
  following: 12,
  creation: {
    name: 'testing',
    url: 'https://www.roblox.com/games/96307550698915/testing',
  },
  about: 'Public Roblox profile linked with LovterrSH gaming telemetry.',
};

export const SKILL_BARS = [
  { name: 'GO / BACKEND', pct: 88, tone: 'accent' as const },
  { name: 'TYPESCRIPT / NODE', pct: 86, tone: 'accent' as const },
  { name: 'PHP / LARAVEL', pct: 78, tone: 'gold' as const },
  { name: 'CTF / SECURITY', pct: 76, tone: 'jade' as const },
  { name: 'REACT / FULL-STACK', pct: 74, tone: 'azure' as const },
  { name: 'KOTLIN / FLUTTER', pct: 68, tone: 'azure' as const },
];

export const SKILL_DOMAINS = [
  {
    title: 'BACKEND & APIS',
    tag: 'BE',
    items: ['Go', 'TypeScript', 'Node.js', 'Express', 'PHP', 'Laravel', 'Drizzle ORM', 'PostgreSQL', 'Microservices', 'REST APIs'],
  },
  {
    title: 'OCCASIONAL FULL-STACK & MOBILE',
    tag: 'UI',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Kotlin (Android)', 'Flutter / Dart', 'Java'],
  },
  {
    title: 'CYBERSECURITY & CTF',
    tag: 'SEC',
    items: ['Cryptography', 'Web Exploitation', 'Binary / Pwn', 'Reverse Engineering', 'Forensics', 'OSINT', 'KoTH / Assembly'],
  },
  {
    title: 'LINUX & TOOLING',
    tag: 'DEV',
    items: ['Arch Linux', 'Docker Compose', 'Keycloak / SSO', 'Payment Gateways', 'Git & CI', 'Hyprland', 'Neovim / CLI'],
  },
];

export const TIMELINE_COLUMNS = [
  { key: 'jan', label: 'JAN' },
  { key: 'feb', label: 'FEB' },
  { key: 'mar', label: 'MAR' },
  { key: 'apr', label: 'APR' },
  { key: 'may', label: 'MAY' },
  { key: 'jun', label: 'JUN' },
  { key: 'jul', label: 'JUL' },
  { key: 'aug', label: 'AUG' },
  { key: 'sep', label: 'SEP' },
  { key: 'oct', label: 'OCT' },
  { key: 'nov', label: 'NOV' },
  { key: 'dec', label: 'DEC' },
];

export const TIMELINE_BARS: TimelineBar[] = [
  {
    id: 'tl-ara7',
    label: 'ARA 7.0 (Finalist)',
    period: 'FEB 7–MAR 10, 2026',
    role: 'FINALIST',
    startCol: 1.21,
    endCol: 2.32,
    days: 32,
    lane: 0,
    labelSide: 'right',
    tone: 'jade',
    targetRoute: 'ctf',
    detail: 'ARA 7.0 CTF (ITS Surabaya) — Warmup & Quals to Final round (kumapens).',
  },
  {
    id: 'tl-thcon',
    label: 'THCon 2K26 (#337)',
    period: 'MAY 7–8, 2026',
    role: '#337',
    startCol: 4.19,
    endCol: 4.26,
    days: 2,
    lane: 1,
    labelSide: 'right',
    tone: 'azure',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3186',
    detail: 'THCon 2K26 CTF (2d) — 200 pts · 0.870 CTFtime rating (kumapens).',
  },
  {
    id: 'tl-securinets',
    label: 'Securinets (#222)',
    period: 'OCT 17–18, 2026',
    role: '#222',
    startCol: 9.52,
    endCol: 9.58,
    days: 2,
    lane: 2,
    labelSide: 'left',
    tone: 'azure',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3364',
    detail: 'Securinets CTF Quals 2026 (2d) — 556 pts · 5.412 rating (kumapens).',
  },
  {
    id: 'tl-platypwn',
    label: 'Platypwn (#42)',
    period: 'NOV 13–14, 2026',
    role: '#42',
    startCol: 10.4,
    endCol: 10.47,
    days: 2,
    lane: 0,
    labelSide: 'left',
    tone: 'accent',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3082',
    detail: 'Platypwn 2026 (2d) — #42 global · 5,425 CTF pts · 16.585 rating.',
  },
  {
    id: 'tl-glacier',
    label: 'GlacierCTF (#69)',
    period: 'NOV 20–21, 2026',
    role: '#69',
    startCol: 10.63,
    endCol: 10.7,
    days: 2,
    lane: 1,
    labelSide: 'left',
    tone: 'gold',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3337',
    detail: 'GlacierCTF 2026 (2d) — #69 global · 1,150 CTF pts · 40.436 rating.',
  },
  {
    id: 'tl-crate',
    label: 'Crate-CTF (#31)',
    period: 'NOV 21, 2026',
    role: '#31',
    startCol: 10.67,
    endCol: 10.71,
    days: 1,
    lane: 3,
    labelSide: 'left',
    tone: 'jade',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3336',
    detail: 'Crate-CTF 2026 (1d) — #31 global · 3,920 CTF pts · 38.194 rating.',
  },
  {
    id: 'tl-redreaper',
    label: 'RedReaper (#23)',
    period: 'NOV 27, 2026',
    role: '#23',
    startCol: 10.87,
    endCol: 10.9,
    days: 1,
    lane: 4,
    labelSide: 'left',
    tone: 'gold',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3502',
    detail: 'RedReaper CTF (1d) — #23 global (best rank) · 5,010 pts · 17.768 rating.',
  },
  {
    id: 'tl-tuctf',
    label: 'TUCTF (#95)',
    period: 'DEC 4–6, 2026',
    role: '#95',
    startCol: 11.1,
    endCol: 11.19,
    days: 3,
    lane: 2,
    labelSide: 'left',
    tone: 'azure',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3518',
    detail: 'TUCTF 2026 (3d) — #95 global · 1,020 CTF pts · 12.272 rating.',
  },
  {
    id: 'tl-nitectf',
    label: 'niteCTF (#36)',
    period: 'DEC 11–13, 2026',
    role: '#36',
    startCol: 11.32,
    endCol: 11.42,
    days: 2,
    lane: 5,
    labelSide: 'left',
    tone: 'accent',
    targetRoute: 'ctf',
    url: 'https://ctftime.org/event/3367',
    detail: 'niteCTF 2026 (2d) — #36 global · 2,800 pts · 41.562 rating (highest weight).',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'production-systems',
    slug: 'production-systems',
    index: '01',
    name: 'Production Microservices Suite',
    category: 'work',
    year: '2026 — Present',
    role: 'Backend Engineer (Currently Working)',
    stack: ['Go', 'TypeScript', 'Node.js', 'PHP', 'Docker', 'PostgreSQL', 'Keycloak', 'React'],
    badge: 'WORKING',
    status: 'CURRENTLY WORKING',
    summary:
      'Active production engineering across multi-service commercial platforms: designing and maintaining microservice backends and API gateways, while occasionally stepping into full-stack web work across booking, procurement, ERP, and POS systems.',
    highlights: [
      'Architect and maintain Go workspace, Node.js, and PHP microservice boundaries behind unified API gateways.',
      'Build containerized Docker Compose environments, auth routing, and SSO/Keycloak session hardening.',
      'Integrate payment gateway callbacks, ERP sync pipelines, and occasional React/Next.js backoffice features.',
    ],
    asciiArt: [
      '┌──────────┐    ┌───────────────┐    ┌──────────────┐',
      '│  CLIENTS │───>│  API GATEWAY  │───>│  GO / TS /   │',
      '│ Web/CMS  │    │ Auth · Proxy  │    │  PHP SRVS    │',
      '└──────────┘    └───────┬───────┘    └──────┬───────┘',
      '                        v                   v        ',
      '                 [Linux / Docker]    [Postgres · ERP]',
    ],
  },
  {
    id: 'jagawarga',
    slug: 'jagawarga-iofest',
    index: '02',
    name: 'JagaWarga — Civic Platform',
    category: 'fullstack',
    year: '2026',
    role: 'Full-Stack Web Build (IOFest 2026)',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    badge: 'COMPETITION',
    status: 'SHIPPED',
    summary:
      'Digital neighborhood & civic coordination platform built for IOFest 2026, connecting citizens and local government tiers from RT/RW up to municipal agencies in real time.',
    highlights: [
      'Built on Next.js 16 App Router with custom route middleware and role-aware dashboards.',
      'Designed community reporting, verification feeds, and local governance status workflows.',
      'Structured for fast mobile-first access with clean routing and state boundaries.',
    ],
    asciiArt: [
      '  [ CITIZENS ] ──> RT / RW Layer ──> [ PEMDA HUB ]',
      '        │                │                 │      ',
      '   Live Report      Verify Feed       Dispatch    ',
      '   Next.js 16 · App Router · Tailwind v4 · TS     ',
    ],
  },
  {
    id: 'lsp-smkn24',
    slug: 'lsp-smkn24-portal',
    index: '03',
    name: 'LSP SMKN 24 Jakarta Portal',
    category: 'fullstack',
    year: '2025 — 2026',
    role: 'Backend & Full-Stack Contributor',
    stack: ['Express', 'Drizzle ORM', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    badge: 'FULL-STACK',
    status: 'COMPLETED',
    summary:
      'Competency certification & assessment platform for LSP SMKN 24 Jakarta featuring a TypeScript Express + Drizzle ORM backend API paired with a React/Vite web frontend.',
    highlights: [
      'Over 115 commits across paired backend and frontend services with typed Drizzle schema migrations.',
      'Implemented REST contracts, Postman QA collections, document generation, and Chart.js analytics.',
      'Handled end-to-end delivery from database schema design to frontend integration.',
    ],
    asciiArt: [
      '  TwoDev (Vite + React)  <══ REST JSON ══>  twodev_be',
      '  ├─ Radix UI + cmdk                       ├─ Express',
      '  ├─ Chart.js Analytics                    ├─ Drizzle',
      '  └─ Certification Flow                    └─ SQL DB ',
    ],
  },
  {
    id: 'trava',
    slug: 'trava-platform',
    index: '04',
    name: 'Trava — Go Backend & Flutter Client',
    category: 'backend',
    year: '2025',
    role: 'Creator (Go + Flutter)',
    stack: ['Go', 'REST API', 'Dart', 'Flutter'],
    badge: 'GITHUB',
    status: 'OPEN SOURCE',
    summary:
      'Cross-platform travel application powered by a dedicated Go REST API (Trava-be) paired with a Flutter/Dart mobile client (Trava).',
    highlights: [
      'Clean separation between the Go API backend and cross-platform Flutter client.',
      'Focused on fast JSON endpoints, clean handler architecture, and smooth mobile state.',
    ],
    repoUrl: 'https://github.com/LovterrSH/Trava-be',
    cloneCmd: 'git clone https://github.com/LovterrSH/Trava-be.git',
    asciiArt: [
      '  ┌──────────────────┐         ┌──────────────────┐',
      '  │  Trava (Flutter) │ ──HTTP> │   Trava-be (Go)  │',
      '  │  Dart Cross-Plat │ <─JSON─ │   REST Handlers  │',
      '  └──────────────────┘         └──────────────────┘',
    ],
  },
  {
    id: 'stockgo',
    slug: 'stockgo-suite',
    index: '05',
    name: 'StockGo — Inventory API & Android App',
    category: 'mobile',
    year: '2025',
    role: 'Creator (TypeScript + Kotlin)',
    stack: ['TypeScript', 'Node.js', 'Kotlin', 'Android'],
    badge: 'GITHUB',
    status: 'OPEN SOURCE',
    summary:
      'Native Android inventory management client written in Kotlin backed by a modular TypeScript REST API (stockgo-be).',
    highlights: [
      'Built native Android flows in Kotlin paired with a TypeScript inventory backend.',
      'Designed around clean stock tracking, CRUD endpoints, and mobile data sync.',
    ],
    repoUrl: 'https://github.com/LovterrSH/stockgo-be',
    cloneCmd: 'git clone https://github.com/LovterrSH/stockgo-be.git',
    asciiArt: [
      '  ┌──────────────────┐         ┌──────────────────┐',
      '  │ StockGo (Kotlin) │ ──API─> │  stockgo-be (TS) │',
      '  │ Native Android   │ <─DATA─ │  Inventory Core  │',
      '  └──────────────────┘         └──────────────────┘',
    ],
  },
  {
    id: 'ventra-be',
    slug: 'ventra-api',
    index: '06',
    name: 'Ventra — Express TypeScript API',
    category: 'backend',
    year: '2025',
    role: 'Backend Developer',
    stack: ['TypeScript', 'Express.js', 'Drizzle ORM', 'Node.js'],
    badge: 'GITHUB',
    status: 'OPEN SOURCE',
    summary:
      'Modular Express.js + TypeScript backend API using Drizzle ORM for structured schema management and clean service layering.',
    highlights: [
      'Strict TypeScript compilation pipeline with Drizzle Kit migrations.',
      'Organized route controllers, validation middleware, and database repositories.',
    ],
    repoUrl: 'https://github.com/LovterrSH/ventra_be',
    cloneCmd: 'git clone https://github.com/LovterrSH/ventra_be.git',
    asciiArt: [
      '  $ npm run build && node dist/index.js',
      '  [ ok ] express router mounted',
      '  [ ok ] drizzle schema connected',
    ],
  },
  {
    id: 'hospital-react',
    slug: 'hospital-react',
    index: '07',
    name: 'Hospital Management Web UI',
    category: 'fullstack',
    year: '2025',
    role: 'Web Developer',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    badge: 'GITHUB',
    status: 'OPEN SOURCE',
    summary:
      'TypeScript React dashboard interface for clinical scheduling, patient record management, and hospital operations.',
    highlights: [
      'Componentized scheduling tables and typed frontend state models.',
      'Built for fast clinical data lookup and structured operational views.',
    ],
    repoUrl: 'https://github.com/LovterrSH/hospital-react',
    cloneCmd: 'git clone https://github.com/LovterrSH/hospital-react.git',
    asciiArt: [
      '  HOSPITAL-REACT // TS + REACT',
      '  ├─ Patient Index',
      '  ├─ Shift & Doctor Schedule',
      '  └─ Operational Dashboard',
    ],
  },
  {
    id: 'ourbook-kotlin',
    slug: 'ourbook-android',
    index: '08',
    name: 'OurBook & School Android Apps',
    category: 'mobile',
    year: '2024 — 2025',
    role: 'Android Developer',
    stack: ['Kotlin', 'Java', 'Android SDK', 'Gradle'],
    badge: 'GITHUB',
    status: 'OPEN SOURCE',
    summary:
      'Collection of native Android & Java projects including OurBook (Kotlin), Java-Datasiswa, Clean, and SMKN 24 Jakarta mobile utilities.',
    highlights: [
      'Built native Kotlin & Java applications covering student records, library workflows, and school utilities.',
      'Strong foundation in JVM/Android build pipelines and clean object-oriented design.',
    ],
    repoUrl: 'https://github.com/LovterrSH/OurBook',
    cloneCmd: 'git clone https://github.com/LovterrSH/OurBook.git',
    asciiArt: [
      '  ./gradlew assembleDebug',
      '  ├─ OurBook (Kotlin)',
      '  ├─ Java-Datasiswa (Java)',
      '  └─ SMKN24JAKARTA (Android)',
    ],
  },
];

export const CTF_TEAM = {
  name: 'kumapens',
  playerHandle: 'Lovter',
  playerUrl: 'https://ctftime.org/user/210031',
  teamUrl: 'https://ctftime.org/team/305909',
  country: 'Indonesia',
  globalRank2026: '#515',
  countryRank2026: '#14',
  ratingPoints2026: '173.097',
  scoredEventsTotal: 8,
  members: [
    'Lovter',
    'revariosayiddinaalhabsy',
    'satr',
    'bararara',
    'dafaal171717',
    'Sr_GeZa',
    'ella',
  ],
};

export const CTF_RECORDS: CtfRecord[] = [
  {
    id: 'nitectf-2026',
    slug: 'nitectf-2026',
    event: 'niteCTF 2026',
    year: '2026',
    dateTag: 'DEC 11–13',
    place: '#36',
    placeNum: 36,
    ctfPoints: '2,800',
    ratingPoints: '41.562',
    categories: ['PWN', 'CRYPTO', 'WEB', 'KOTH', 'WEB3'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3367',
    summary: 'Highest CTFtime rating weight event of 2026 (41.562 pts) — full jeopardy board push plus custom RISC-V/assembly King-of-the-Hill bots.',
    notes: [
      'Placed #36 globally with 2,800.00 CTF points and 41.562 rating points.',
      'Worked across V8 pwn, Web3, crypto, DFIR, and iterative C/assembly bots for König.io & Kothatro KoTH ladders.',
    ],
  },
  {
    id: 'tuctf-2026',
    slug: 'tuctf-2026',
    event: 'TUCTF 2026',
    year: '2026',
    dateTag: 'DEC 4–6',
    place: '#95',
    placeNum: 95,
    ctfPoints: '1,020',
    ratingPoints: '12.272',
    categories: ['WEB', 'CRYPTO', 'REV', 'MISC'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3518',
    summary: 'Top-100 global finish adding 12.272 rating points to the 2026 campaign.',
    notes: ['Finished #95 overall with 1,020.00 CTF points.'],
  },
  {
    id: 'redreaper-2026',
    slug: 'redreaper-ctf-2026',
    event: 'RedReaper CTF',
    year: '2026',
    dateTag: 'NOV 27',
    place: '#23',
    placeNum: 23,
    ctfPoints: '5,010',
    ratingPoints: '17.768',
    categories: ['CRYPTO', 'WEB', 'REV', 'MISC'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3502',
    summary: 'Top-25 international finish with kumapens on CTFtime, clearing high-point challenges across multiple categories.',
    notes: [
      'Highest overall placement of the 2026 CTFtime season (#23 globally).',
      'Scored 5,010.00 CTF points earning 17.768 CTFtime rating weight.',
    ],
  },
  {
    id: 'cratectf-2026',
    slug: 'crate-ctf-2026',
    event: 'Crate-CTF 2026',
    year: '2026',
    dateTag: 'NOV 21',
    place: '#31',
    placeNum: 31,
    ctfPoints: '3,920',
    ratingPoints: '38.194',
    categories: ['CRYPTO', 'WEB', 'FORENSICS', 'PWN'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3336',
    summary: 'Strong global Top-35 result delivering 38.194 CTFtime rating points for kumapens.',
    notes: [
      'Finished #31 globally with 3,920.00 CTF points.',
      'Second highest rating contribution of the 2026 season.',
    ],
  },
  {
    id: 'glacierctf-2026',
    slug: 'glacierctf-2026',
    event: 'GlacierCTF 2026',
    year: '2026',
    dateTag: 'NOV 20–21',
    place: '#69',
    placeNum: 69,
    ctfPoints: '1,150',
    ratingPoints: '40.436',
    categories: ['CRYPTO', 'WEB', 'PWN', 'REV'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3337',
    summary: 'High-weight international competition earning 40.436 CTFtime rating points.',
    notes: [
      'Placed #69 in a heavily weighted global field.',
      'Major boost toward kumapens reaching #14 in Indonesia.',
    ],
  },
  {
    id: 'platypwn-2026',
    slug: 'platypwn-2026',
    event: 'Platypwn 2026',
    year: '2026',
    dateTag: 'NOV 13–14',
    place: '#42',
    placeNum: 42,
    ctfPoints: '5,425',
    ratingPoints: '16.585',
    categories: ['PWN', 'WEB', 'REV', 'CRYPTO'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3082',
    summary: 'Top-50 placement with highest raw point haul of the season (5,425 pts).',
    notes: [
      'Finished #42 internationally with 5,425.00 CTF points.',
      'Consistent team coverage across web, binary, and reverse engineering.',
    ],
  },
  {
    id: 'securinets-2026',
    slug: 'securinets-quals-2026',
    event: 'Securinets CTF Quals 2026',
    year: '2026',
    dateTag: 'OCT 17–18',
    place: '#222',
    placeNum: 222,
    ctfPoints: '556',
    ratingPoints: '5.412',
    categories: ['WEB', 'CRYPTO', 'MISC'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3364',
    summary: 'Participated in Securinets Qualifiers earning 556 CTF points and 5.412 rating weight.',
    notes: ['Ranked #222 among global competing squads.'],
  },
  {
    id: 'thcon-2026',
    slug: 'thcon-2k26',
    event: 'THCon 2K26 CTF',
    year: '2026',
    dateTag: 'MAY 7–8',
    place: '#337',
    placeNum: 337,
    ctfPoints: '200',
    ratingPoints: '0.870',
    categories: ['WEB', 'MISC'],
    kind: 'ctftime',
    team: 'kumapens',
    url: 'https://ctftime.org/event/3186',
    summary: 'Scored entry in THCon 2K26 CTF contributing to the 2026 kumapens ledger.',
    notes: ['Ranked #337 with 200.00 CTF points.'],
  },
  {
    id: 'ara-7-final',
    slug: 'ara-7-its-2026',
    event: 'ARA 7.0 CTF — ITS Surabaya',
    year: '2026',
    dateTag: 'FEB–MAR',
    place: 'FINALIST',
    categories: ['CRYPTO', 'WEB', 'PWN', 'REV', 'FORENSICS'],
    kind: 'local',
    team: 'kumapens',
    summary: 'Advanced through Warmup and Qualifiers to compete in the ARA 7.0 Final round across full-spectrum jeopardy categories.',
    notes: [
      'Cleared qualification stage into the ARA 7.0 Final round.',
      'Solved reverse engineering, binary analysis, web exploitation, and cryptography challenges.',
    ],
  },
];

export const OSU_PROFILE = {
  userId: '26515778',
  username: 'Rifqi Kamluddin',
  url: 'https://osu.ppy.sh/users/26515778',
  country: 'Indonesia',
  mode: 'osu!mania 4K',
  globalRank: '#5,097',
  countryRank: '#152',
  pp: '11,061',
  accuracy: '96.92%',
  playCount: '32,175',
  playTime: '30d 20h 54m',
  level: '98',
  levelProgress: 12,
  medals: 49,
  joined: 'October 2021',
  playstyle: 'Mouse, Keyboard',
  rankedScore: '1,876,772,498',
  totalScore: '13,168,221,090',
  maxCombo: '11,884',
  replaysWatched: 98,
  grades: {
    ssh: 55,
    ss: 359,
    sh: 380,
    s: 985,
    a: 118,
  },
};

export const OSU_TOP_PLAYS: OsuPlay[] = [
  {
    rank: 1,
    title: 'Rebirth the end',
    artist: 'Noah feat. Ai Ohsera',
    difficulty: '[4K] Denouement',
    mods: ['HT', 'HD', 'CL', 'MR'],
    grade: 'SH',
    accuracy: '97.91%',
    pp: 626,
    weightedPp: 626,
    weightPct: 100,
    url: 'https://osu.ppy.sh/beatmapsets/1956376#mania/4094064',
  },
  {
    rank: 2,
    title: 'XaleidoscopiX',
    artist: 'xi',
    difficulty: '[4K] Re:7sRef',
    mods: ['CL', 'MR'],
    grade: 'S',
    accuracy: '96.63%',
    pp: 625,
    weightedPp: 594,
    weightPct: 95,
    url: 'https://osu.ppy.sh/beatmapsets/2404667#mania/5216542',
  },
  {
    rank: 3,
    title: 'Chimera Dragons',
    artist: 'Camellia',
    difficulty: '[4K] Set the Seas Ablaze',
    mods: ['CL', 'MR'],
    grade: 'S',
    accuracy: '95.38%',
    pp: 608,
    weightedPp: 549,
    weightPct: 90,
    url: 'https://osu.ppy.sh/beatmapsets/2421186#mania/5267170',
  },
  {
    rank: 4,
    title: 'Executioner',
    artist: 'Laur',
    difficulty: '[4K] Harbinger of Death',
    mods: ['HT', 'HD', 'CL', 'MR'],
    grade: 'SH',
    accuracy: '98.52%',
    pp: 590,
    weightedPp: 506,
    weightPct: 86,
    url: 'https://osu.ppy.sh/beatmapsets/2369185#mania/5111622',
  },
  {
    rank: 5,
    title: 'Kikai No Tsubasa (feat. Kasane Teto)',
    artist: 'Camellia',
    difficulty: '[4K] Celtic Gearheart :: Ascension',
    mods: ['HT', 'CL', 'MR'],
    grade: 'A',
    accuracy: '94.99%',
    pp: 578,
    weightedPp: 471,
    weightPct: 81,
    url: 'https://osu.ppy.sh/beatmapsets/2422085#mania/5269878',
  },
  {
    rank: 6,
    title: 'Evreka',
    artist: 'Halv vs. kuro',
    difficulty: '[4K] Khrysos',
    mods: ['HD', 'CL', 'MR'],
    grade: 'SH',
    accuracy: '97.72%',
    pp: 572,
    weightedPp: 443,
    weightPct: 77,
    url: 'https://osu.ppy.sh/beatmapsets/2262507#mania/4816094',
  },
  {
    rank: 7,
    title: 'SEISHUN://NO_HACKING',
    artist: 'takehirotei',
    difficulty: '[4K] NYA://VIVID_SPARKLING',
    mods: ['HD', 'CL', 'MR'],
    grade: 'SH',
    accuracy: '98.73%',
    pp: 571,
    weightedPp: 420,
    weightPct: 74,
    url: 'https://osu.ppy.sh/beatmapsets/2503449#mania/5510352',
  },
  {
    rank: 8,
    title: 'marguerite inorganique',
    artist: 'DeformedEutopia (Nirotiy + AiSS)',
    difficulty: '[4K] Unfurling Grace Amidst the Whispering Winds of Time',
    mods: ['HT', 'HD', 'CL', 'MR'],
    grade: 'SH',
    accuracy: '96.72%',
    pp: 566,
    weightedPp: 395,
    weightPct: 70,
    url: 'https://osu.ppy.sh/beatmapsets/2438208#mania/5317311',
  },
];
