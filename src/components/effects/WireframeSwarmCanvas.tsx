'use client';

import { useRef } from 'react';
import { useAgentic } from '@/context/AgenticContext';
import {
  useWireframeSwarm,
  type PreloaderPhase,
} from '@/hooks/useWireframeSwarm';

export interface WireframeSwarmCanvasProps {
  readonly onPreloaderPhaseChange: (phase: PreloaderPhase) => void;
}

export default function WireframeSwarmCanvas({
  onPreloaderPhaseChange,
}: WireframeSwarmCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isAgenticEnabled, isReducedMotion } = useAgentic();

  useWireframeSwarm({
    canvasRef,
    isAgenticEnabled,
    isReducedMotion,
    onPreloaderPhaseChange,
  });

  return <canvas id="agentic-canvas" ref={canvasRef} aria-hidden="true" />;
}
