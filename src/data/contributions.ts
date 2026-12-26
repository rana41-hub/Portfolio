import type {
  ContributedProjectKey,
  ContributedProjectRow,
  ProjectItem,
} from '@/types/portfolio';

export const CONTRIBUTIONS_SECTION_HEADER = {
  tag: '02B // ENGINEERING CONTRIBUTIONS',
  titleLine1: 'PROJECTS I HAVE',
  titleLine2: 'CONTRIBUTED IN',
  subtext:
    'Multi-tenant production backends, RBAC security boundaries, compliance pipelines, and automated test suites engineered in collaborative teams.',
} as const;

export const CONTRIBUTED_PROJECT_ROWS: readonly ContributedProjectRow[] = [
  {
    key: 'vx-petrol-partner',
    wfLabel: 'CONTRIB_VX_PETROL',
    ariaLabel: 'Inspect VX-Petrol Partner engineering contribution details',
    kicker: 'MULTI-TENANT BACKEND // FINTECH & COMPLIANCE',
    title: 'VX-PETROL PARTNER',
    description:
      'Built a multi-tenant backend (47 REST APIs) with tenant isolation, 7-role RBAC, HttpOnly JWT auth, AWS S3 compliance pipelines, integer-paise 18% GST Cashfree billing, concurrency-safe 100-owner caps, and 23 Vitest test suites.',
    techPills: [
      'TypeScript',
      'Next.js',
      'PostgreSQL',
      'Drizzle ORM',
      'Redis',
      'AWS S3',
      'Zod',
      'Vitest',
    ],
    statValue: '47',
    statLabel: 'REST APIs · 23 Suites',
    year: '2026',
    repoUrl: 'https://github.com/Muba9161/VX-Petrol-Partner',
  },
  {
    key: 'vorldx-quotation-mou',
    wfLabel: 'CONTRIB_VORLDX_SIGN',
    ariaLabel:
      'Inspect VorldX Quotation, MOU & Digital Signing Platform contribution details',
    kicker: 'MULTI-TENANT WORKFLOWS // PDF & DIGITAL SIGNING',
    title: 'VORLDX \u2014 QUOTATION, MOU & DIGITAL SIGNING',
    description:
      'Architected 57 Next.js route handlers with PostgreSQL/Prisma, session-based RBAC, Google OAuth 2.0, CSRF & Redis rate limiting, pdf-lib white-label generation, OTP digital signing, BullMQ/Redis email queues, Docker Compose, and 48 Vitest test suites.',
    techPills: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'pdf-lib',
      'Docker',
      'Vitest',
    ],
    statValue: '57',
    statLabel: 'Route Handlers · 48 Suites',
    year: '2026',
    repoUrl: 'https://github.com/Muba9161/VX_QuotationMaker',
  },
];

export const CONTRIBUTED_PROJECTS: Record<ContributedProjectKey, ProjectItem> = {
  'vx-petrol-partner': {
    category: 'MULTI-TENANT BACKEND // FINTECH & COMPLIANCE',
    title: 'VX-Petrol Partner',
    summary:
      'Multi-tenant SaaS backend engineered with strict tenant isolation, 7-role RBAC, AWS S3 document compliance pipelines, and idempotent GST billing.',
    metrics: [
      ['47', 'REST APIs Built'],
      ['7-Role', 'RBAC & Tenant Isolation'],
      ['23', 'Vitest Test Suites'],
    ],
    highlights: [
      'Built a multi-tenant backend (47 REST APIs) using Next.js, TypeScript, PostgreSQL (Drizzle ORM), and Redis with tenant isolation, 7-role RBAC, HttpOnly JWT auth, rate-limited Email OTP, and a Redis-cached Saarthi integration API.',
      'Engineered AWS S3 compliance document pipelines (presigned URLs, versioned reviews, file validation), integer-paise 18% GST billing with idempotent Cashfree webhooks, a concurrency-safe 100-owner cap (SELECT ... FOR UPDATE), and 23 Vitest test suites.',
    ],
    stack: [
      'TypeScript',
      'Next.js',
      'PostgreSQL',
      'Drizzle ORM',
      'Redis',
      'AWS S3',
      'Zod',
      'Vitest',
    ],
    repoUrl: 'https://github.com/Muba9161/VX-Petrol-Partner',
  },
  'vorldx-quotation-mou': {
    category: 'MULTI-TENANT WORKFLOWS // PDF & DIGITAL SIGNING',
    title: 'VorldX \u2014 Quotation, MOU & Digital Signing Platform',
    summary:
      'Enterprise document lifecycle, white-label PDF generation, external OTP signing, and queued bulk email platform built on Next.js route handlers and PostgreSQL.',
    metrics: [
      ['57', 'Next.js Route Handlers'],
      ['BullMQ', 'Async Bulk Email Queues'],
      ['48', 'Vitest Test Suites'],
    ],
    highlights: [
      'Architected multi-tenant backend APIs (57 Next.js route handlers) with PostgreSQL/Prisma, session-based RBAC, Google OAuth 2.0, CSRF protection, Redis rate limiting, and full Quotation/MOU/Template lifecycles with pdf-lib generation and white-label letterhead branding.',
      'Built secure external document sharing and digital signing (share tokens, email OTP, signature capture, snapshots, signed PDF certificates), async bulk email queues with BullMQ/Redis, Docker Compose setup, and 48 Vitest test suites.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'pdf-lib',
      'Docker',
      'Vitest',
    ],
    repoUrl: 'https://github.com/Muba9161/VX_QuotationMaker',
  },
};
