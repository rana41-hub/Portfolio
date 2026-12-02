import type {
  HeroMetric,
  IlluminationSegment,
  NavLinkItem,
  PortfolioMeta,
  PrincipleCardItem,
  SocialLinkItem,
  TimelineItem,
  ToolkitCardItem,
} from '@/types/portfolio';

export const PORTFOLIO_META: PortfolioMeta = {
  name: 'Rana Pratap Singh',
  role: 'Full Stack Developer',
  location: 'Lucknow, India',
  email: 'ranapratapsingh.dev@gmail.com',
  timeZone: 'Asia/Kolkata',
};

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  watermark: 'PORTFOLIO',
  eyebrow: 'FULL STACK DEVELOPER \u2022 LUCKNOW, IN',
  nameLines: ['RANA', 'PRATAP', 'SINGH'] as const,
  bio: 'Engineering low-latency full-stack systems, compliant FinTech APIs, and applied AI platforms built for real-world scale.',
  ctaLabel: 'View Shipped Work \u2192',
  ctaHref: '#work',
  statement:
    'From Flutter multimodal AI apps to regulatory KYC pipelines\u2014every interface, API contract, and data layer ships production-hardened.',
  hudTop: '[ FULL STACK ARCHITECT ]',
  hudBottom: '[ AI // SYSTEMS ]',
  portraitAlt: 'Rana Pratap Singh \u2014 Full Stack Developer in a black suit',
} as const;

export const HERO_METRICS: readonly HeroMetric[] = [
  { value: '10', suffix: '+', label: 'Projects Shipped' },
  { value: '4', suffix: '+', label: 'Core Stacks' },
  { value: '99.9', suffix: '%', label: 'Uptime Focus' },
];

export const MARQUEE_ITEMS: readonly string[] = [
  'PYTHON',
  'REACT.JS',
  'NODE.JS',
  'DJANGO',
  'FLUTTER',
  'PYTORCH',
  'SQLITE',
  'FIREBASE',
  'REST APIS',
];

export const PHILOSOPHY_CONTENT = {
  tag: '01 // ETHOS',
  headingLines: ['Background &', 'Philosophy'] as const,
} as const;

export const ILLUMINATION_SEGMENTS: readonly IlluminationSegment[] = [
  {
    text: 'I engineer software built for real networks, tight latency budgets, and unpredictable load\u2014from ',
    accent: false,
  },
  { text: 'patchy mobile connections', accent: true },
  { text: ' and ', accent: false },
  { text: 'edge AI devices', accent: true },
  { text: ' to ', accent: false },
  { text: 'high-trust FinTech workflows', accent: true },
  {
    text: '. I obsess over the unglamorous layers\u2014schema discipline, deterministic APIs, and graceful recovery\u2014because that is what makes ambitious products feel effortless.',
    accent: false,
  },
];

export const PRINCIPLES: readonly PrincipleCardItem[] = [
  {
    wfLabel: 'PRINCIPLE_01',
    meta: '01 / END-TO-END OWNERSHIP',
    title: 'Schema to Screen',
    description:
      'Architecting relational models, stateless REST APIs, and responsive UI components with zero handoff friction.',
  },
  {
    wfLabel: 'PRINCIPLE_02',
    meta: '02 / PERFORMANCE FIRST',
    title: 'Low-Latency Execution',
    description:
      'Eliminating bloat, optimizing critical render paths, and structuring async pipelines to stay locked at 60fps.',
  },
  {
    wfLabel: 'PRINCIPLE_03',
    meta: '03 / APPLIED INTELLIGENCE',
    title: 'Practical AI Integration',
    description:
      'Embedding LLMs, OCR, vernacular speech, and ML forecasting directly into production workflows.',
  },
];

export const EXPERIENCE_CONTENT = {
  tag: '03 // EXECUTION VELOCITY',
  titleLine1: 'FAST HANDS.',
  titleLine2: 'REAL RESULTS.',
  subtext:
    'Zero-to-one product sprints, hardened backend pipelines, and measurable production reliability.',
} as const;

export const TIMELINE_ITEMS: readonly TimelineItem[] = [
  {
    wfLabel: 'EXP_01',
    role: 'Co-Founder & Full Stack Engineer',
    org: 'MindForge',
    description:
      'Leading full-stack architecture and delivery of multimodal AI mobile products across Flutter clients, Node.js orchestration, OCR, and Gemini inference.',
    period: '2026',
  },
  {
    wfLabel: 'EXP_02',
    role: 'Software Engineering Intern',
    org: 'FinTech & Onboarding Systems',
    description:
      'Engineered regulatory KYC & PESO verification pipelines, idempotent webhook handlers, and split-payment REST APIs for merchant onboarding.',
    period: '2026',
  },
  {
    wfLabel: 'EDU_01',
    role: 'B.Tech, Computer Science & Engineering',
    org: 'BBD, Lucknow',
    description:
      'Coursework and systems research in data structures, operating systems, database internals, computer networks, and applied machine learning.',
    period: '2022\u20132026',
  },
];

export const MANIFESTO_CONTENT = {
  tag: '04 // ENGINEERING CREED',
  titleLines: ['LESS TALK.', 'MORE', 'DEPLOYS.'] as const,
  copy: "Architecture decks don't serve users\u2014deployed, monitored, fault-tolerant software does. I ship tight feedback loops, clean contracts, and real benchmarks over slideware.",
  cardKicker: '// PRODUCTION RULE #01',
  cardQuote: "IF IT ISN'T IN PRODUCTION, IT'S JUST A RUMOUR.",
} as const;

export const TOOLKIT_CONTENT = {
  tag: '05 // TECHNICAL ARSENAL',
  titleLine1: 'THE',
  titleLine2: 'TOOLKIT.',
  subtext:
    'Languages, runtimes, and infrastructure selected for velocity, observability, and clean abstractions.',
} as const;

export const TOOLKIT_CARDS: readonly ToolkitCardItem[] = [
  {
    wfLabel: 'STK_FRONT',
    meta: '01 // UI',
    title: 'Frontend Systems',
    description:
      'Responsive component architectures, accessible state management, and 60fps canvas/CSS motion.',
    techPills: ['React.js', 'HTML5 / CSS3', 'ES6+ JS', 'Responsive UI'],
  },
  {
    wfLabel: 'STK_BACK',
    meta: '02 // CORE',
    title: 'Backend & APIs',
    description:
      'Resilient REST services, auth boundaries, payment routing, and regulatory verification workflows.',
    techPills: ['Node.js', 'Express', 'Django', 'REST APIs'],
  },
  {
    wfLabel: 'STK_AIML',
    meta: '03 // INTELLIGENCE',
    title: 'Applied AI & ML',
    description:
      'Multimodal LLM integration, OCR pipelines, time-series forecasting, and edge voice inference.',
    techPills: ['Python', 'PyTorch', 'Gemini API', 'OCR / Speech'],
  },
  {
    wfLabel: 'STK_MOBILE',
    meta: '04 // NATIVE',
    title: 'Mobile Development',
    description:
      'Cross-platform mobile apps with native hardware access, offline caching, and fluid gestures.',
    techPills: ['Flutter', 'Dart', 'Offline-First', 'Media APIs'],
  },
  {
    wfLabel: 'STK_DATA',
    meta: '05 // STORAGE',
    title: 'Databases & Cloud',
    description:
      'Relational schemas, embedded SQLite stores, real-time sync, and edge-ready deployments.',
    techPills: ['SQLite', 'Firebase', 'PostgreSQL', 'Cloud Storage'],
  },
  {
    wfLabel: 'STK_DEV',
    meta: '06 // WORKFLOW',
    title: 'Developer Tooling',
    description:
      'Disciplined version control, API contract testing, structured debugging, and CI environments.',
    techPills: ['Git / GitHub', 'Linux / CLI', 'Postman', 'VS Code'],
  },
];

export const FOOTER_CONTENT = {
  tag: '06 // INITIATE COLLABORATION',
  titleLines: ["LET'S BUILD", 'SOMETHING', 'BOLD.'] as const,
  description:
    'Available for full-stack engineering roles, AI product builds, and technical collaborations from Lucknow, India.',
  vortexCaption: 'THE BUILD TEAM IS ALREADY HERE',
  signatureText: 'RANA PRATAP SINGH',
  locationLabel: 'LUCKNOW, IN',
} as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { label: 'GitHub', href: 'https://github.com/ranapratapsingh-dev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rana-pratap-singh-dev' },
  { label: 'X / Twitter', href: 'https://x.com/ranapratap_dev' },
];
