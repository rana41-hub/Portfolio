'use client';

import { useRef } from 'react';
import { MarqueeStrip } from '@/components/ui/MarqueeStrip';
import { HERO_CONTENT, HERO_METRICS } from '@/data/portfolio';
import { HeroPortraitStage } from './HeroPortraitStage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-name">
      <div className="hero-floor-wrap" aria-hidden="true">
        <div className="hero-horizon" />
        <div className="hero-floor-grid" />
      </div>

      <div
        className="hero-watermark"
        aria-hidden="true"
        data-wireframe=""
        data-wf-label="PORTFOLIO_BG"
        data-wf-status="mounting 3d..."
      >
        {HERO_CONTENT.watermark}
      </div>

      <div className="container hero-stage">
        <div
          className="hero-left"
          data-wireframe=""
          data-wf-label="HERO_ID"
          data-wf-status="building layout..."
        >
          <div className="role-eyebrow">{HERO_CONTENT.eyebrow}</div>
          <h1 id="hero-name" className="name-stack">
            <span>{HERO_CONTENT.nameLines[0]}</span>
            <span>{HERO_CONTENT.nameLines[1]}</span>
            <span className="accent">{HERO_CONTENT.nameLines[2]}</span>
          </h1>
          <p className="hero-bio">{HERO_CONTENT.bio}</p>
          <a href={HERO_CONTENT.ctaHref} className="btn btn-primary">
            {HERO_CONTENT.ctaLabel}
          </a>
        </div>

        <HeroPortraitStage heroRef={heroRef} />

        <div
          className="hero-right"
          data-wireframe=""
          data-wf-label="TELEMETRY"
          data-wf-status="styling hero..."
        >
          <p className="hero-statement">{HERO_CONTENT.statement}</p>
          <div className="hero-metrics">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="h-metric">
                <span className="h-metric-val">
                  {metric.value}
                  <span className="accent">{metric.suffix}</span>
                </span>
                <span className="h-metric-lbl">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MarqueeStrip ariaLabel="Core Technologies" />
    </section>
  );
}
