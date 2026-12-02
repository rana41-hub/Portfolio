import type { CertificateItem } from '@/types/portfolio';

export const CERTIFICATES_SECTION_HEADER = {
  eyebrow: '05 // VERIFIED CREDENTIALS',
  titlePrimary: 'VERIFIED',
  titleAccent: 'CERTIFICATIONS.',
  subtitle:
    'Industry training, hackathon honors, and cloud engineering credentials.',
} as const;

export const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: 'vorldx-fullstack',
    title: 'Full Stack Developer Completion',
    issuer: 'VorldX',
    category: 'INDUSTRY TRAINING',
    date: 'October 27, 2026',
    imagePath: '/certificates/vorldx-training.jpg',
  },
  {
    id: 'kalpathon-2026',
    title: '1st Position \u2014 App Development Track (Kalpathon 2.0)',
    issuer: 'BBD University & IEEE CIS UP Section',
    category: 'HACKATHON WINNER',
    date: 'April 9, 2026',
    imagePath: '/certificates/kalpathon-2026.jpeg',
  },
  {
    id: 'google-ai-studio',
    title: 'Building & Deploying Applications with Google AI Studio',
    issuer: 'GUVI \u00D7 HCL \u00B7 Google for Education Partner',
    category: 'GENERATIVE AI',
    date: 'January 25, 2026',
    credentialId: '19S3arR810797V66c3',
    credentialUrl: 'https://www.guvi.in/certificate?id=19S3arR810797V66c3',
    imagePath: '/certificates/google-ai-studio.jpg',
  },
  {
    id: 'hack2skill-solution-challenge',
    title: 'GDG on Campus Solution Challenge',
    issuer: 'Google Developer Groups \u00D7 Hack2skill',
    category: 'AI & INNOVATION',
    date: '2025',
    credentialId: '2025H2S01GSC-107981',
    imagePath: '/certificates/hack2skill-solution-challenge.jpg',
  },
  {
    id: 'gcp-arcade-week-1',
    title: 'Google Cloud Skills Boost Arcade Trivia \u2014 Week 1',
    issuer: 'Google Cloud',
    category: 'CLOUD SKILL BADGE',
    date: 'August 2025',
    imagePath: '/certificates/trivia-week-1.png',
    isBadge: true,
  },
  {
    id: 'gcp-arcade-week-2',
    title: 'Google Cloud Skills Boost Arcade Trivia \u2014 Week 2',
    issuer: 'Google Cloud',
    category: 'CLOUD SKILL BADGE',
    date: 'August 2025',
    imagePath: '/certificates/trivia-week-2.png',
    isBadge: true,
  },
  {
    id: 'gcp-arcade-week-3',
    title: 'Google Cloud Skills Boost Arcade Trivia \u2014 Week 3',
    issuer: 'Google Cloud',
    category: 'CLOUD SKILL BADGE',
    date: 'August 2025',
    imagePath: '/certificates/trivia-week-3.png',
    isBadge: true,
  },
  {
    id: 'gcp-arcade-week-4',
    title: 'Google Cloud Skills Boost Arcade Trivia \u2014 Week 4',
    issuer: 'Google Cloud',
    category: 'CLOUD SKILL BADGE',
    date: 'August 2025',
    imagePath: '/certificates/trivia-week-4.png',
    isBadge: true,
  },
];
