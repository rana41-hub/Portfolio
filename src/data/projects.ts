import type { ProjectCardRow, ProjectItem, ProjectKey } from '@/types/portfolio';

export const SHIPPED_SECTION_HEADER = {
  tag: '02 // PRODUCTION DEPLOYMENTS',
  titleLine1: "THINGS I'VE",
  titleLine2: 'SHIPPED.',
  subtext:
    'Production-grade applications, edge AI systems, and regulatory APIs. Click any row to inspect architecture details.',
} as const;

export const SHIPPED_PROJECT_ROWS: readonly ProjectCardRow[] = [
  {
    key: 'mindforge',
    wfLabel: 'PRJ_MINDFORGE',
    ariaLabel: 'Inspect MINDFORGE_PARAM architecture details',
    kicker: 'MULTIMODAL AI // MOBILE PLATFORM',
    title: 'MINDFORGE_PARAM',
    description:
      'Cross-platform Flutter & Node.js/Express multimodal AI mobile app integrating Gemini reasoning, document OCR, and bilingual speech modules.',
    techPills: ['Flutter', 'Node.js', 'Express', 'Gemini API', 'OCR'],
    statValue: '99.2%',
    statLabel: 'OCR + AI Accuracy',
    year: '2026',
  },
  {
    key: 'prakash',
    wfLabel: 'PRJ_PRAKASH',
    ariaLabel: 'Inspect PRAKASH-AI architecture details',
    kicker: 'EDGE COMPUTING // IOT ASSISTANT',
    title: 'PRAKASH-AI',
    description:
      'Edge-computing vernacular smart-home assistant engineered for offline-first voice commands and automated energy-saving device workflows.',
    techPills: ['Python', 'Edge AI', 'SQLite', 'IoT Rules'],
    statValue: '<45ms',
    statLabel: 'Edge Response',
    year: '2026',
  },
  {
    key: 'petroflow',
    wfLabel: 'PRJ_PETROFLOW',
    ariaLabel: 'Inspect PETROFLOW ENGINE architecture details',
    kicker: 'FINTECH // COMPLIANCE ENGINE',
    title: 'PETROFLOW ENGINE',
    description:
      'Regulatory KYC, PESO compliance verification, and split-payment onboarding REST API architecture for high-trust merchant workflows.',
    techPills: ['Django', 'REST APIs', 'React.js', 'KYC Engine'],
    statValue: '100%',
    statLabel: 'Automated KYC',
    year: '2026',
  },
  {
    key: 'wind',
    wfLabel: 'PRJ_WIND_ML',
    ariaLabel: 'Inspect WIND PREDICTOR architecture details',
    kicker: 'APPLIED ML // ANALYTICS',
    title: 'WIND PREDICTOR',
    description:
      'Time-series machine learning wind energy forecasting pipeline predicting turbine output, paired with an interactive analytical dashboard.',
    techPills: ['PyTorch', 'Python', 'React.js', 'Forecasting'],
    statValue: 'R\u00B2 0.96',
    statLabel: 'Forecast Score',
    year: '2025',
  },
];

export const PROJECTS: Record<ProjectKey, ProjectItem> = {
  mindforge: {
    category: 'MULTIMODAL AI // MOBILE PLATFORM',
    title: 'MindForge_Param',
    summary:
      'Cross-platform Flutter & Node.js/Express multimodal AI mobile platform unifying Gemini reasoning, document OCR, and bilingual speech workflows.',
    metrics: [
      ['99.2%', 'OCR + AI Accuracy'],
      ['Flutter + Node', 'Architecture'],
      ['2026', 'Shipped'],
    ],
    highlights: [
      'Stateless Node.js/Express orchestration layer streaming structured Gemini responses to mobile clients.',
      'Optical character recognition (OCR) pipelines for camera-captured documents and contextual Q&A.',
      'Bilingual speech-to-text and voice synthesis modules with resilient offline caching.',
    ],
    stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'Gemini API', 'OCR', 'Speech AI'],
  },
  prakash: {
    category: 'EDGE COMPUTING // IOT ASSISTANT',
    title: 'PRAKASH-AI',
    summary:
      'Edge-computing vernacular smart-home assistant engineered for offline-first voice automation and automated energy-saving device workflows.',
    metrics: [
      ['<45ms', 'Edge Response'],
      ['Vernacular', 'Voice Engine'],
      ['2026', 'Shipped'],
    ],
    highlights: [
      'Low-footprint local intent parsing for vernacular voice commands on constrained edge hardware.',
      'Automated rule engine profiling appliance usage and triggering energy-saving schedules.',
      'Embedded SQLite backing device state and telemetry logs for zero-latency local recovery.',
    ],
    stack: ['Python', 'Edge AI', 'SQLite', 'IoT Automation', 'Speech Processing'],
  },
  petroflow: {
    category: 'FINTECH // COMPLIANCE ENGINE',
    title: 'PetroFlow Engine',
    summary:
      'Regulatory KYC, PESO compliance verification, and split-payment onboarding REST API architecture for high-trust merchant workflows.',
    metrics: [
      ['100%', 'Automated KYC'],
      ['Split-Pay', 'REST Routing'],
      ['2026', 'Shipped'],
    ],
    highlights: [
      'Multi-stage state machines enforcing document verification, PESO license checks, and audit trails.',
      'Split-payment REST endpoints with idempotency keys and deterministic ledger reconciliation.',
      'Operator review portal in React.js surfacing verification bottlenecks and compliance status.',
    ],
    stack: ['Django', 'Python', 'React.js', 'REST APIs', 'KYC Engine', 'SQLite'],
  },
  wind: {
    category: 'APPLIED ML // ANALYTICS',
    title: 'Wind Predictor',
    summary:
      'Time-series machine learning wind energy forecasting pipeline predicting turbine output from meteorological data with an analytical dashboard.',
    metrics: [
      ['R\u00B2 0.96', 'Forecast Score'],
      ['PyTorch', 'Model Core'],
      ['2025', 'Shipped'],
    ],
    highlights: [
      'Feature engineering pipelines normalizing wind speed, air density, and directional shear vectors.',
      'Trained PyTorch regression models forecasting short- and medium-horizon megawatt output.',
      'Exposed forecasts via lightweight API to an interactive dashboard comparing predicted vs. actual curves.',
    ],
    stack: ['PyTorch', 'Python', 'React.js', 'Data Pipelines', 'REST APIs'],
  },
};
