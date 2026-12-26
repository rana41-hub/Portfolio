import type { TestimonialItem } from '@/types/portfolio';

export const TESTIMONIALS_SECTION_HEADER = {
  tag: '05B // FIELD ENDORSEMENTS',
  titleLine1: 'TRUSTED BY',
  titleLine2: 'BUILDERS.',
  subtext:
    'Starter endorsements across engineering sprints, hackathon tracks, and multi-tenant system builds—ready for your exact collaborator quotes.',
} as const;

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    wfLabel: 'TESTIM_01',
    indexTag: '01 // VORLDX SYSTEMS',
    quote:
      'Rana translated complex attendance rules, policy calculations, and leave workflows into a unified web, mobile, and API architecture with fast turnaround and clean code boundaries.',
    badge: 'WEB + MOBILE + API',
    monogram: 'VX',
    author: 'Engineering Lead',
    role: 'VorldX Product Team',
  },
  {
    wfLabel: 'TESTIM_02',
    indexTag: '02 // KALPATHON 2.0',
    quote:
      'Delivered an end-to-end mobile application under hackathon constraints with sharp UI execution, practical architecture decisions, and live demo stability that earned 1st Position.',
    badge: '1ST PLACE // APP TRACK',
    monogram: 'K2',
    author: 'App Development Track',
    role: 'BBD University & IEEE CIS',
  },
  {
    wfLabel: 'TESTIM_03',
    indexTag: '03 // MULTI-TENANT BACKEND',
    quote:
      'Structured multi-tenant PostgreSQL schemas, strict RBAC guards, Redis rate limiting, and comprehensive Vitest coverage so production routes shipped predictable and audit-ready.',
    badge: 'RBAC + VITEST SUITES',
    monogram: 'PS',
    author: 'Backend Collaborator',
    role: 'Production Engineering Sprint',
  },
];
