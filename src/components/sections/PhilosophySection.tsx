'use client';

import { Fragment, useEffect, useMemo, useRef } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import {
  ILLUMINATION_SEGMENTS,
  PHILOSOPHY_CONTENT,
  PRINCIPLES,
} from '@/data/portfolio';

interface StatementToken {
  readonly key: string;
  readonly text: string;
  readonly isWord: boolean;
  readonly accent: boolean;
}

export function PhilosophySection() {
  const { isReducedMotion } = useAgentic();
  const illumRef = useRef<HTMLParagraphElement | null>(null);

  const tokens = useMemo<readonly StatementToken[]>(() => {
    const out: StatementToken[] = [];
    let idx = 0;
    ILLUMINATION_SEGMENTS.forEach((seg, segIdx) => {
      seg.text.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        out.push({
          key: `${segIdx}-${idx++}`,
          text: part,
          isWord: !/^\s+$/.test(part),
          accent: seg.accent,
        });
      });
    });
    return out;
  }, []);

  useEffect(() => {
    const illumEl = illumRef.current;
    if (!illumEl) return;

    const words = Array.from(
      illumEl.querySelectorAll<HTMLElement>('.illum-word'),
    );
    if (!words.length) return;

    let rafId: number | null = null;

    const updateIllum = () => {
      rafId = null;
      if (isReducedMotion) {
        words.forEach((w) => w.classList.add('is-lit'));
        return;
      }
      const r = illumEl.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const progress = Math.max(
        0,
        Math.min(1, (vh * 0.82 - r.top) / (r.height + vh * 0.25)),
      );
      const litCount = Math.round(progress * words.length);
      for (let i = 0; i < words.length; i++) {
        words[i].classList.toggle('is-lit', i < litCount);
      }
    };

    const scheduleUpdate = () => {
      if (!isReducedMotion && rafId === null) {
        rafId = requestAnimationFrame(updateIllum);
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    updateIllum();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isReducedMotion]);

  return (
    <section
      className="section"
      id="philosophy"
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        <div className="philosophy-top">
          <div
            className="philosophy-sticky"
            data-wireframe=""
            data-wf-label="PHIL_TAG"
          >
            <span className="section-tag">{PHILOSOPHY_CONTENT.tag}</span>
            <h2 id="philosophy-heading" className="sticky-label">
              {PHILOSOPHY_CONTENT.headingLines[0]}
              <br />
              {PHILOSOPHY_CONTENT.headingLines[1]}
            </h2>
          </div>

          <div className="philosophy-right">
            <p
              id="illum-statement"
              ref={illumRef}
              className="illum-statement"
              data-wireframe=""
              data-wf-label="ILLUM_COPY"
            >
              {tokens.map((token) =>
                token.isWord ? (
                  <span
                    key={token.key}
                    className={
                      isReducedMotion ? 'illum-word is-lit' : 'illum-word'
                    }
                    data-accent={token.accent ? '1' : undefined}
                  >
                    {token.text}
                  </span>
                ) : (
                  <Fragment key={token.key}>{token.text}</Fragment>
                ),
              )}
            </p>

            <div className="principles-grid">
              {PRINCIPLES.map((principle) => (
                <article
                  key={principle.wfLabel}
                  className="card principle-card"
                  data-wireframe=""
                  data-wf-label={principle.wfLabel}
                >
                  <div className="card-meta">{principle.meta}</div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
