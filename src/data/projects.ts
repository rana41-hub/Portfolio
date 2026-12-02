import type { ProjectCardRow, ProjectItem, ProjectKey } from '@/types/portfolio';

export const SHIPPED_SECTION_HEADER = {
  tag: '02 // PRODUCTION DEPLOYMENTS',
  titleLine1: "PROJECTS I'VE",
  titleLine2: 'BUILT',
  subtext:
    'Production-grade full-stack applications and enterprise systems. Click any row to inspect architecture details.',
} as const;

export const SHIPPED_PROJECT_ROWS: readonly ProjectCardRow[] = [
  {
    key: 'vorldx',
    wfLabel: 'PRJ_VORLDX',
    ariaLabel: 'Inspect VorldX Attendance Management System architecture details',
    kicker: 'ENTERPRISE FULL-STACK // WEB & MOBILE',
    title: 'VORLDX ATTENDANCE',
    description:
      'Enterprise-grade, full-stack employee attendance tracking, policy calculation, and leave management system featuring an Admin Web Portal, REST Backend, and Employee Mobile App.',
    techPills: ['Admin Web', 'Employee Mobile', 'Node.js', 'REST API', 'Policy Engine'],
    statValue: '3-Tier',
    statLabel: 'Web + Mobile + API',
    year: '2026',
    repoUrl: 'https://github.com/rana41-hub/vorldx-attendance',
  },
  {
    key: 'college-discovery',
    wfLabel: 'PRJ_COLLEGE_DISCOVERY',
    ariaLabel: 'Inspect College Discovery Platform architecture details',
    kicker: 'FULL-STACK WEB // NEXT.JS & PRISMA',
    title: 'COLLEGE DISCOVERY PLATFORM',
    description:
      'Full-stack college search, comparison, and course fee discovery platform built with Next.js App Router, Prisma ORM, user authentication, and saved shortlists.',
    techPills: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    statValue: 'Live',
    statLabel: 'Vercel Production',
    year: '2026',
    repoUrl: 'https://github.com/rana41-hub/College-Discovery-Platform',
    liveUrl: 'https://college-discovery-platform-five.vercel.app',
  },
];

export const PROJECTS: Record<ProjectKey, ProjectItem> = {
  vorldx: {
    category: 'ENTERPRISE FULL-STACK // WEB & MOBILE',
    title: 'VorldX Attendance Management System',
    summary:
      'Enterprise-grade, full-stack employee attendance tracking, policy calculation, and leave management system featuring an Admin Web Portal, REST Backend, and Employee Mobile App.',
    metrics: [
      ['3-Tier', 'Web, Mobile & API'],
      ['24/7', 'Attendance & Leave'],
      ['2026', 'Architecture'],
    ],
    highlights: [
      'Multi-surface system combining an admin web dashboard, employee mobile app, and centralized backend API.',
      'Automated attendance policy calculation engine handling check-ins, shift rules, and leave approval workflows.',
      'Role-based employee profile management and audit-ready attendance reporting.',
    ],
    stack: ['Admin Web', 'Employee Mobile', 'Node.js', 'REST API', 'Policy Engine'],
    repoUrl: 'https://github.com/rana41-hub/vorldx-attendance',
  },
  'college-discovery': {
    category: 'FULL-STACK WEB // NEXT.JS & PRISMA',
    title: 'College Discovery Platform',
    summary:
      'Full-stack college search, comparison, and course fee discovery platform built with Next.js App Router, Prisma ORM, user authentication, and saved shortlists.',
    metrics: [
      ['Live', 'Vercel Deployment'],
      ['Prisma', 'Course & Fee Schema'],
      ['2026', 'Full-Stack App'],
    ],
    highlights: [
      'Interactive college listing and detail pages with per-course fee structures and skeleton loading states.',
      'Side-by-side college comparison engine with authenticated user accounts and saved college shortlists.',
      'Type-safe Prisma data layer deployed continuously on Vercel.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/rana41-hub/College-Discovery-Platform',
    liveUrl: 'https://college-discovery-platform-five.vercel.app',
  },
};
