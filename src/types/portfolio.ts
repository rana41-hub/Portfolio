export type ProjectKey = 'vorldx' | 'college-discovery';

export type ContributedProjectKey = 'vx-petrol-partner' | 'vorldx-quotation-mou';

export interface PortfolioMeta {
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly email: string;
  readonly timeZone: string;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetric {
  readonly value: string;
  readonly suffix: string;
  readonly label: string;
}

export interface IlluminationSegment {
  readonly text: string;
  readonly accent: boolean;
}

export interface PrincipleCardItem {
  readonly wfLabel: string;
  readonly meta: string;
  readonly title: string;
  readonly description: string;
}

export interface ProjectCardRow {
  readonly key: ProjectKey;
  readonly wfLabel: string;
  readonly ariaLabel: string;
  readonly kicker: string;
  readonly title: string;
  readonly description: string;
  readonly techPills: readonly string[];
  readonly statValue: string;
  readonly statLabel: string;
  readonly year: string;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
}

export interface ContributedProjectRow {
  readonly key: ContributedProjectKey;
  readonly wfLabel: string;
  readonly ariaLabel: string;
  readonly kicker: string;
  readonly title: string;
  readonly description: string;
  readonly techPills: readonly string[];
  readonly statValue: string;
  readonly statLabel: string;
  readonly year: string;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
}

export interface ProjectItem {
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly metrics: readonly (readonly [string, string])[];
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly repoUrl?: string;
  readonly liveUrl?: string;
}

export interface TimelineItem {
  readonly wfLabel: string;
  readonly kind: 'work' | 'education';
  readonly badgeLabel: string;
  readonly role: string;
  readonly org: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly period: string;
}

export interface ToolkitCardItem {
  readonly wfLabel: string;
  readonly meta: string;
  readonly title: string;
  readonly description: string;
  readonly techPills: readonly string[];
}

export interface SocialLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface CertificateItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly category: string;
  readonly date: string;
  readonly credentialId?: string;
  readonly credentialUrl?: string;
  readonly imagePath: string;
  readonly isBadge?: boolean;
}

export interface TestimonialItem {
  readonly wfLabel: string;
  readonly indexTag: string;
  readonly quote: string;
  readonly badge: string;
  readonly monogram: string;
  readonly author: string;
  readonly role: string;
}

export interface SwarmCursor {
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  label: string;
  showLabel: boolean;
  el: Element | null;
  corner: number;
  angle: number;
  ring: number;
  speed: number;
}
