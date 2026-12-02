'use client';

import { useEffect, type RefObject } from 'react';

export interface UseTilt3DOptions {
  readonly targetRef: RefObject<HTMLElement | null>;
  readonly isReducedMotion: boolean;
  readonly maxRotateX?: number;
  readonly maxRotateY?: number;
  readonly lerpFactor?: number;
  readonly threshold?: number;
}

/**
 * Reusable viewport-gated 3D mouse-tilt hook using 0.08 lerp interpolation.
 * Mutates element transform directly via ref to avoid React re-renders.
 */
export function useTilt3D({
  targetRef,
  isReducedMotion,
  maxRotateX = 6,
  maxRotateY = 7,
  lerpFactor = 0.08,
  threshold = 0.05,
}: UseTilt3DOptions): void {
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    if (isReducedMotion) {
      el.style.transform = '';
      return;
    }

    let rafId: number | null = null;
    let isVisible = false;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const stopRAF = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      if (isReducedMotion || document.hidden || !isVisible) {
        rafId = null;
        return;
      }

      curX += (targetX - curX) * lerpFactor;
      curY += (targetY - curY) * lerpFactor;
      el.style.transform = `rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;

      rafId = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (!isReducedMotion && !document.hidden && isVisible && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          ensureRunning();
        } else {
          stopRAF();
        }
      },
      { threshold },
    );
    observer.observe(el);

    const handleMouseMove = (e: MouseEvent) => {
      if (isReducedMotion) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      targetY = nx * maxRotateY;
      targetX = -ny * maxRotateX;
      ensureRunning();
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRAF();
      } else {
        ensureRunning();
      }
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopRAF();
      observer.disconnect();
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      el.style.transform = '';
    };
  }, [targetRef, isReducedMotion, maxRotateX, maxRotateY, lerpFactor, threshold]);
}
