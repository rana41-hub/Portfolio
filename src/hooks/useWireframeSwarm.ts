'use client';

import { useEffect, useRef, type RefObject } from 'react';
import type { SwarmCursor } from '@/types/portfolio';

export type PreloaderPhase = 'orbit' | 'burst' | 'done';

export interface UseWireframeSwarmOptions {
  readonly canvasRef: RefObject<HTMLCanvasElement | null>;
  readonly isAgenticEnabled: boolean;
  readonly isReducedMotion: boolean;
  readonly onPreloaderPhaseChange?: (phase: PreloaderPhase) => void;
}

interface BuildMeta {
  readonly t0: number;
  readonly status: string;
}

interface DockCenter {
  readonly x: number;
  readonly y: number;
  readonly rad: number;
}

const COLORS = ['#EF4444', '#38BDF8', '#FACC15', '#A855F7', '#22C55E', '#EC4899'] as const;
const TAGS = [
  'UI_01',
  'API_04',
  'SYS_02',
  'ML_07',
  'DOM_09',
  'NET_11',
  'DB_03',
  'CSS_05',
  'AUTH_8',
  'EDGE_6',
  'VEC_12',
  'OPS_10',
] as const;

const BUILD_MS = 650;
const INTRO_ORBIT_MS = 900;
const PRELOADER_DONE_DELAY_MS = 320;
const DESKTOP_N = 34;
const MOBILE_N = 12;

function createCursor(index: number, width: number, height: number): SwarmCursor {
  const angle = (index / DESKTOP_N) * Math.PI * 2;
  const radius = 135 + (index % 4) * 26;
  return {
    x: width * 0.5 + Math.cos(angle) * radius,
    y: height * 0.5 + Math.sin(angle) * radius,
    tx: Math.random() * width,
    ty: Math.random() * height,
    color: COLORS[index % COLORS.length],
    label: TAGS[index % TAGS.length],
    showLabel: index % 2 === 0,
    el: null,
    corner: index % 4,
    angle,
    ring: index % 3,
    speed: 0.12 + (index % 5) * 0.018,
  };
}

function drawCrosshair(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.beginPath();
  ctx.moveTo(x - 6, y);
  ctx.lineTo(x + 6, y);
  ctx.moveTo(x, y - 6);
  ctx.lineTo(x, y + 6);
  ctx.stroke();
}

function drawWireframeOverlay(
  ctx: CanvasRenderingContext2D,
  el: Element,
  meta: BuildMeta,
  progress: number,
  viewH: number,
  monoFont: string,
): void {
  const r = el.getBoundingClientRect();
  if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > viewH) return;
  const alpha = Math.max(0, 1 - progress * 1.12);
  if (alpha <= 0.02) return;

  const x = Math.round(r.left);
  const y = Math.round(r.top);
  const rw = Math.round(r.width);
  const rh = Math.round(r.height);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.setLineDash([6, 4]);
  ctx.lineDashOffset = -progress * 52;
  ctx.strokeStyle = progress < 0.5 ? '#EF4444' : 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, rw, rh);
  ctx.setLineDash([]);

  ctx.strokeStyle = '#FFFFFF';
  drawCrosshair(ctx, x, y);
  drawCrosshair(ctx, x + rw, y);
  drawCrosshair(ctx, x, y + rh);
  drawCrosshair(ctx, x + rw, y + rh);

  const labelText = `${meta.status} (${rw}\u00D7${rh})`;
  ctx.font = `600 10px ${monoFont}`;
  const tw = ctx.measureText(labelText).width + 12;
  const ty = y > 24 ? y - 20 : y + 6;
  ctx.fillStyle = 'rgba(5, 5, 5, 0.9)';
  ctx.fillRect(x, ty, tw, 17);
  ctx.strokeStyle = '#EF4444';
  ctx.strokeRect(x, ty, tw, 17);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(labelText, x + 6, ty + 12);
  ctx.restore();
}

function drawCursorArrow(
  ctx: CanvasRenderingContext2D,
  cursor: SwarmCursor,
  monoFont: string,
): void {
  ctx.save();
  ctx.translate(cursor.x, cursor.y);
  ctx.shadowColor = cursor.color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 13);
  ctx.lineTo(3.8, 9.8);
  ctx.lineTo(7.2, 15.2);
  ctx.lineTo(9.4, 14);
  ctx.lineTo(6, 8.6);
  ctx.lineTo(10.8, 8.2);
  ctx.closePath();
  ctx.fillStyle = cursor.color;
  ctx.fill();
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = '#050505';
  ctx.stroke();

  if (cursor.showLabel) {
    ctx.shadowBlur = 0;
    ctx.font = `600 9px ${monoFont}`;
    const bw = ctx.measureText(cursor.label).width + 8;
    ctx.fillStyle = 'rgba(13, 13, 13, 0.88)';
    ctx.fillRect(11, 10, bw, 14);
    ctx.strokeStyle = cursor.color;
    ctx.lineWidth = 0.75;
    ctx.strokeRect(11, 10, bw, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(cursor.label, 15, 20);
  }
  ctx.restore();
}

function updateCursorTarget(
  cursor: SwarmCursor,
  builds: Map<Element, BuildMeta>,
  dockCenter: DockCenter | null,
  width: number,
  height: number,
  now: number,
): number {
  if (cursor.el) {
    const r = cursor.el.getBoundingClientRect();
    const m = builds.get(cursor.el);
    const p = m ? Math.min((now - m.t0) / BUILD_MS, 1) : 1;
    const ph = (cursor.corner * 0.25 + p * 0.85) % 1;
    if (ph < 0.25) {
      cursor.tx = r.left + (ph / 0.25) * r.width;
      cursor.ty = r.top;
    } else if (ph < 0.5) {
      cursor.tx = r.right;
      cursor.ty = r.top + ((ph - 0.25) / 0.25) * r.height;
    } else if (ph < 0.75) {
      cursor.tx = r.right - ((ph - 0.5) / 0.25) * r.width;
      cursor.ty = r.bottom;
    } else {
      cursor.tx = r.left;
      cursor.ty = r.bottom - ((ph - 0.75) / 0.25) * r.height;
    }
    return 0.25;
  }

  if (dockCenter) {
    cursor.angle +=
      (cursor.ring % 2 === 0 ? 1 : -1) * (0.02 + cursor.ring * 0.008);
    const rad = dockCenter.rad * (0.48 + cursor.ring * 0.26);
    cursor.tx = dockCenter.x + Math.cos(cursor.angle) * rad;
    cursor.ty = dockCenter.y + Math.sin(cursor.angle) * rad;
    return 0.16;
  }

  if (
    Math.hypot(cursor.tx - cursor.x, cursor.ty - cursor.y) < 18 ||
    Math.random() < 0.006
  ) {
    cursor.tx = 24 + Math.random() * (width - 48);
    cursor.ty = 72 + Math.random() * (height - 100);
  }
  return cursor.speed * 0.34;
}

/**
 * Multi-cursor <canvas> swarm, 0-900ms preloader orbit & burst,
 * IntersectionObserver [data-wireframe] assembly tracer, and footer cursor vortex.
 */
export function useWireframeSwarm({
  canvasRef,
  isAgenticEnabled,
  isReducedMotion,
  onPreloaderPhaseChange,
}: UseWireframeSwarmOptions): void {
  const hasCompletedIntroRef = useRef(false);
  const phaseCallbackRef = useRef(onPreloaderPhaseChange);
  useEffect(() => {
    phaseCallbackRef.current = onPreloaderPhaseChange;
  }, [onPreloaderPhaseChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dock = document.getElementById('swarm-dock');
    const footer = document.getElementById('contact');

    const reveal = (el: Element) => {
      el.classList.add('wf-revealed');
      el.setAttribute('data-wf-revealed', 'true');
    };

    const revealAll = () => {
      document.querySelectorAll('[data-wireframe]').forEach(reveal);
      hasCompletedIntroRef.current = true;
      phaseCallbackRef.current?.('done');
    };

    if (!canvas || isReducedMotion || !isAgenticEnabled) {
      revealAll();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      revealAll();
      return;
    }

    const resolvedMono = getComputedStyle(document.documentElement)
      .getPropertyValue('--font-mono')
      .trim();
    const monoFont = resolvedMono || '"JetBrains Mono", monospace';

    let disposed = false;
    let rafId: number | null = null;
    let hidden = document.hidden;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let footerOn = false;
    let introPhase = !hasCompletedIntroRef.current;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const bootTime = performance.now();
    const cursors: SwarmCursor[] = [];
    const builds = new Map<Element, BuildMeta>();
    const revealed = new WeakSet<Element>();
    const observedEls = new Set<Element>();
    const queuedRevealEls = new Set<Element>();
    const pendingTimers = new Set<ReturnType<typeof setTimeout>>();

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        pendingTimers.delete(id);
        if (!disposed) fn();
      }, ms);
      pendingTimers.add(id);
    };

    const clearTimers = () => {
      pendingTimers.forEach((id) => clearTimeout(id));
      pendingTimers.clear();
    };

    const syncCount = () => {
      const n = w < 768 ? MOBILE_N : DESKTOP_N;
      while (cursors.length < n) {
        cursors.push(createCursor(cursors.length, w, h));
      }
      if (cursors.length > n) cursors.length = n;
    };

    const applyCanvasSize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncCount();
    };

    const assignCursors = (el: Element) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.5;
      const free = cursors
        .filter((c) => !c.el)
        .sort(
          (a, b) =>
            (a.x - cx) ** 2 +
            (a.y - cy) ** 2 -
            ((b.x - cx) ** 2 + (b.y - cy) ** 2),
        );
      const n = Math.min(w < 768 ? 2 : 4, free.length);
      for (let i = 0; i < n; i++) {
        free[i].el = el;
        free[i].corner = i % 4;
      }
    };

    const releaseCursors = (el: Element) => {
      for (const c of cursors) {
        if (c.el === el) {
          c.el = null;
          c.tx = 24 + Math.random() * (w - 48);
          c.ty = 64 + Math.random() * (h - 96);
        }
      }
    };

    const markRevealed = (el: Element) => {
      reveal(el);
      revealed.add(el);
    };

    const startBuild = (el: Element) => {
      if (
        disposed ||
        revealed.has(el) ||
        el.getAttribute('data-wf-revealed') === 'true' ||
        builds.has(el)
      ) {
        return;
      }
      const r = el.getBoundingClientRect();
      const status =
        el.getAttribute('data-wf-status') ||
        `${el.getAttribute('data-wf-label') || 'NODE'} // ${Math.round(r.width)}\u00D7${Math.round(r.height)}`;
      builds.set(el, { t0: performance.now(), status });
      assignCursors(el);
      requestAnimationFrame(() => {
        if (!disposed) markRevealed(el);
      });
    };

    const observeWireframeEl = (el: Element) => {
      if (
        disposed ||
        revealed.has(el) ||
        el.getAttribute('data-wf-revealed') === 'true' ||
        observedEls.has(el)
      ) {
        return;
      }
      observedEls.add(el);
      wfObs.observe(el);
    };

    const scanVisibleUnrevealed = () => {
      if (disposed || introPhase || hidden) return;
      const vh = window.innerHeight;
      document.querySelectorAll('[data-wireframe]').forEach((el) => {
        if (
          revealed.has(el) ||
          el.getAttribute('data-wf-revealed') === 'true'
        ) {
          return;
        }
        observeWireframeEl(el);
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > 12 && r.top < vh - 12) {
          wfObs.unobserve(el);
          observedEls.delete(el);
          startBuild(el);
        }
      });
    };

    const wfObs = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const target = e.target;
          wfObs.unobserve(target);
          observedEls.delete(target);
          const delay = idx++ * 70;
          if (delay) {
            queuedRevealEls.add(target);
            scheduleTimer(() => {
              queuedRevealEls.delete(target);
              startBuild(target);
            }, delay);
          } else {
            startBuild(target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
    );

    const mutObs = new MutationObserver((mutations) => {
      if (disposed || introPhase) return;
      let hasNewWireframe = false;
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches('[data-wireframe]')) {
            observeWireframeEl(node);
            hasNewWireframe = true;
          }
          const nested = node.querySelectorAll('[data-wireframe]');
          if (nested.length > 0) {
            nested.forEach(observeWireframeEl);
            hasNewWireframe = true;
          }
        }
      }
      if (hasNewWireframe && !hidden) {
        scanVisibleUnrevealed();
      }
    });
    mutObs.observe(document.body, { childList: true, subtree: true });

    let footerObs: IntersectionObserver | null = null;
    if (footer) {
      footerObs = new IntersectionObserver(
        (entries) => {
          footerOn = entries[0]?.isIntersecting ?? false;
        },
        { threshold: 0.15 },
      );
      footerObs.observe(footer);
    }

    const step = (now: number) => {
      if (disposed || !isAgenticEnabled || hidden || isReducedMotion) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);

      const introElapsed = now - bootTime;
      if (introPhase) {
        const p = Math.min(introElapsed / INTRO_ORBIT_MS, 1);
        const shrink = 1 - p * 0.42;
        for (const c of cursors) {
          c.angle += 0.045 + c.ring * 0.01;
          const rad = (74 + c.ring * 32) * shrink;
          c.tx = w * 0.5 + Math.cos(c.angle) * rad;
          c.ty = h * 0.5 + Math.sin(c.angle) * rad;
          c.x += (c.tx - c.x) * 0.24;
          c.y += (c.ty - c.y) * 0.24;
          drawCursorArrow(ctx, c, monoFont);
        }
        if (introElapsed >= INTRO_ORBIT_MS) {
          introPhase = false;
          hasCompletedIntroRef.current = true;
          phaseCallbackRef.current?.('burst');
          scheduleTimer(() => {
            phaseCallbackRef.current?.('done');
          }, PRELOADER_DONE_DELAY_MS);
          document
            .querySelectorAll('[data-wireframe]')
            .forEach(observeWireframeEl);
        }
        rafId = requestAnimationFrame(step);
        return;
      }

      for (const [el, meta] of builds.entries()) {
        const p = Math.min((now - meta.t0) / BUILD_MS, 1);
        drawWireframeOverlay(ctx, el, meta, p, h, monoFont);
        if (p >= 1) {
          releaseCursors(el);
          builds.delete(el);
        }
      }

      let dockCenter: DockCenter | null = null;
      if (footerOn && dock && builds.size === 0) {
        const dr = dock.getBoundingClientRect();
        if (dr.top < h && dr.bottom > 0) {
          dockCenter = {
            x: dr.left + dr.width * 0.5,
            y: dr.top + dr.height * 0.5,
            rad: Math.min(dr.width, dr.height) * 0.48,
          };
        }
      }

      for (const c of cursors) {
        const ease = updateCursorTarget(c, builds, dockCenter, w, h, now);
        c.x += (c.tx - c.x) * ease;
        c.y += (c.ty - c.y) * ease;
        drawCursorArrow(ctx, c, monoFont);
      }

      rafId = requestAnimationFrame(step);
    };

    const start = () => {
      if (
        !disposed &&
        isAgenticEnabled &&
        !isReducedMotion &&
        !hidden &&
        rafId === null
      ) {
        rafId = requestAnimationFrame(step);
      }
    };

    const stop = () => {
      clearTimers();
      if (!disposed && queuedRevealEls.size > 0) {
        const pending = Array.from(queuedRevealEls);
        queuedRevealEls.clear();
        pending.forEach(observeWireframeEl);
      } else {
        queuedRevealEls.clear();
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, w, h);
    };

    const handleVisibilityChange = () => {
      hidden = document.hidden;
      if (hidden) {
        stop();
      } else {
        start();
        scanVisibleUnrevealed();
      }
    };

    const handleResize = () => {
      if (window.innerWidth !== w) {
        if (resizeTimer !== null) clearTimeout(resizeTimer);
        applyCanvasSize();
      } else {
        if (resizeTimer !== null) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!disposed) applyCanvasSize();
        }, 120);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    applyCanvasSize();
    if (!introPhase) {
      phaseCallbackRef.current?.('done');
      document
        .querySelectorAll('[data-wireframe]')
        .forEach(observeWireframeEl);
    }
    start();

    return () => {
      disposed = true;
      stop();
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      wfObs.disconnect();
      mutObs.disconnect();
      observedEls.clear();
      if (footerObs) footerObs.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      builds.clear();
    };
  }, [canvasRef, isAgenticEnabled, isReducedMotion]);
}
