'use client';

import { useRef, type RefObject } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import { HERO_CONTENT } from '@/data/portfolio';
import { usePortraitWebGL } from '@/hooks/usePortraitWebGL';

export interface HeroPortraitStageProps {
  readonly heroRef: RefObject<HTMLElement | null>;
}

export function HeroPortraitStage({ heroRef }: HeroPortraitStageProps) {
  const { isReducedMotion } = useAgentic();
  const portraitCardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackImgRef = useRef<HTMLImageElement | null>(null);

  usePortraitWebGL({
    heroRef,
    portraitCardRef,
    canvasRef,
    fallbackImgRef,
    isReducedMotion,
  });

  return (
    <div
      className="hero-portrait-col"
      data-wireframe=""
      data-wf-label="STAGE_3D"
      data-wf-status="mounting 3d..."
    >
      <div className="portrait-scene" id="portrait-scene">
        <div className="portrait-contact-shadow" aria-hidden="true" />
        <div className="portrait-rig" id="portrait-card" ref={portraitCardRef}>
          <div className="portrait-layer-bg" aria-hidden="true">
            <div className="portrait-aura" />
            <div className="portrait-orbit-ring" />
          </div>
          <div className="portrait-layer-subject">
            <canvas
              id="portrait-3d-canvas"
              ref={canvasRef}
              width={680}
              height={1322}
              aria-label="Rana Pratap Singh \u2014 Interactive 3D Portrait"
              hidden
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- Paired with WebGL canvas fallback swap in usePortraitWebGL */}
            <img
              id="portrait-fallback-img"
              ref={fallbackImgRef}
              className="portrait-fallback"
              src="/images/profile.png"
              alt={HERO_CONTENT.portraitAlt}
              width={680}
              height={1322}
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="portrait-layer-hud" aria-hidden="true">
            <span className="hud-bracket tl" />
            <span className="hud-bracket tr" />
            <span className="hud-bracket bl" />
            <span className="hud-bracket br" />
            <div className="hud-tag hud-tag-top">{HERO_CONTENT.hudTop}</div>
            <div className="hud-tag hud-tag-bottom">
              {HERO_CONTENT.hudBottom}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
