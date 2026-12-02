'use client';

import type { PreloaderPhase } from '@/hooks/useWireframeSwarm';

export interface PreloaderProps {
  readonly phase: PreloaderPhase;
}

export function Preloader({ phase }: PreloaderProps) {
  const className =
    phase === 'done'
      ? 'is-burst is-done'
      : phase === 'burst'
        ? 'is-burst'
        : undefined;

  return (
    <div id="preloader" className={className} aria-hidden="true">
      <div className="preloader-badge">RPS</div>
    </div>
  );
}
