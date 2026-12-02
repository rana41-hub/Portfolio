'use client';

import { useEffect, useRef } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import { EXPERIENCE_CONTENT, TIMELINE_ITEMS } from '@/data/portfolio';

const COUNTER_DURATION_MS = 1100;

export function ExperienceSection() {
  const { isReducedMotion } = useAgentic();
  const counterWrapRef = useRef<HTMLDivElement | null>(null);
  const counterValueRef = useRef<HTMLSpanElement | null>(null);
  const countedRef = useRef(false);

  useEffect(() => {
    const cWrap = counterWrapRef.current;
    const cVal = counterValueRef.current;
    if (!cWrap || !cVal) return;

    if (isReducedMotion && countedRef.current) {
      cVal.textContent = '100';
      return;
    }

    if (countedRef.current) return;

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting || countedRef.current) return;
        countedRef.current = true;
        obs.disconnect();

        if (isReducedMotion) {
          cVal.textContent = '100';
          return;
        }

        const t0 = performance.now();
        const tick = (now: number) => {
          if (isReducedMotion) {
            cVal.textContent = '100';
            rafId = null;
            return;
          }
          const p = Math.min((now - t0) / COUNTER_DURATION_MS, 1);
          cVal.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100));
          if (p < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            rafId = null;
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(cWrap);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="container execution-grid">
        <div
          className="execution-sticky"
          data-wireframe=""
          data-wf-label="EXEC_COUNTER"
        >
          <span className="section-tag">{EXPERIENCE_CONTENT.tag}</span>
          <h2 id="experience-heading" className="stacked-title">
            {EXPERIENCE_CONTENT.titleLine1}
            <span className="accent">{EXPERIENCE_CONTENT.titleLine2}</span>
          </h2>
          <div
            className="giant-counter"
            id="execution-counter"
            ref={counterWrapRef}
            aria-label="Execution score 100 percent"
          >
            <span id="counter-value" ref={counterValueRef}>
              0
            </span>
            <span className="accent">%</span>
          </div>
          <p className="execution-sub">{EXPERIENCE_CONTENT.subtext}</p>
        </div>

        <div
          className="timeline-rows"
          aria-label="Experience and Education Timeline"
        >
          {TIMELINE_ITEMS.map((item) => (
            <article
              key={item.wfLabel}
              className="timeline-row"
              data-wireframe=""
              data-wf-label={item.wfLabel}
            >
              <div className="tl-info">
                <h3>{item.role}</h3>
                <div className="tl-org">{item.org}</div>
                <p>{item.description}</p>
              </div>
              <span className="tl-year">{item.period}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
