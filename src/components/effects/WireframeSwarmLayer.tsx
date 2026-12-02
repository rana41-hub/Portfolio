'use client';

import { useState } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import type { PreloaderPhase } from '@/hooks/useWireframeSwarm';
import { Preloader } from './Preloader';
import WireframeSwarmCanvas from './WireframeSwarmCanvas';

export function WireframeSwarmLayer() {
  const { isAgenticEnabled, isReducedMotion } = useAgentic();
  const [preloaderPhase, setPreloaderPhase] = useState<PreloaderPhase>('orbit');

  const effectivePhase: PreloaderPhase =
    isReducedMotion || !isAgenticEnabled ? 'done' : preloaderPhase;

  return (
    <>
      <Preloader phase={effectivePhase} />
      <WireframeSwarmCanvas onPreloaderPhaseChange={setPreloaderPhase} />
    </>
  );
}
