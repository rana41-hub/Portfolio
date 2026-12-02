'use client';

import { useRef } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import { MANIFESTO_CONTENT } from '@/data/portfolio';
import { useTilt3D } from '@/hooks/useTilt3D';

export function ManifestoSection() {
  const { isReducedMotion } = useAgentic();
  const cardRef = useRef<HTMLDivElement | null>(null);

  useTilt3D({
    targetRef: cardRef,
    isReducedMotion,
    maxRotateX: 6,
    maxRotateY: 7,
    lerpFactor: 0.08,
    threshold: 0.05,
  });

  return (
    <section
      className="section manifesto-section"
      aria-labelledby="manifesto-heading"
    >
      <div className="container manifesto-grid">
        <div
          className="manifesto-left"
          data-wireframe=""
          data-wf-label="MANIFESTO_HDR"
        >
          <span className="section-tag">{MANIFESTO_CONTENT.tag}</span>
          <h2 id="manifesto-heading" className="manifesto-title">
            {MANIFESTO_CONTENT.titleLines[0]}
            <span>{MANIFESTO_CONTENT.titleLines[1]}</span>
            <span className="accent">{MANIFESTO_CONTENT.titleLines[2]}</span>
          </h2>
          <p className="manifesto-copy">{MANIFESTO_CONTENT.copy}</p>
        </div>

        <div
          className="manifesto-right"
          data-wireframe=""
          data-wf-label="RUMOUR_CARD"
        >
          <div className="crimson-tilt-card" id="manifesto-card" ref={cardRef}>
            <span className="crimson-kicker">
              {MANIFESTO_CONTENT.cardKicker}
            </span>
            <p className="crimson-quote">{MANIFESTO_CONTENT.cardQuote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
