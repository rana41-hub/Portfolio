'use client';

import { useEffect, type RefObject } from 'react';
import {
  PORTRAIT_DEPTH_SRC,
  PORTRAIT_DIFFUSE_SRC,
  PORTRAIT_FRAGMENT_SHADER,
  PORTRAIT_VERTEX_SHADER,
  REST_LIGHT_X,
  REST_LIGHT_Y,
} from '@/lib/shaders/portraitShaders';

export interface UsePortraitWebGLOptions {
  readonly heroRef: RefObject<HTMLElement | null>;
  readonly portraitCardRef: RefObject<HTMLDivElement | null>;
  readonly canvasRef: RefObject<HTMLCanvasElement | null>;
  readonly fallbackImgRef: RefObject<HTMLImageElement | null>;
  readonly isReducedMotion: boolean;
}

interface WebGLPortraitController {
  loadTextures: (diffuseSrc: string, depthSrc: string) => Promise<void>;
  render: (mx: number, my: number, lx: number, ly: number) => void;
  dispose: () => void;
}

const LERP_FACTOR = 0.08;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  src: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext): {
  program: WebGLProgram;
  vs: WebGLShader;
  fs: WebGLShader;
} | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, PORTRAIT_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, PORTRAIT_FRAGMENT_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  return { program, vs, fs };
}

function loadImage(
  src: string,
  isCancelled: () => boolean,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      if (isCancelled()) {
        reject(new Error('Image load cancelled after unmount'));
        return;
      }
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${src}`));
    };
    img.src = src;
  });
}

function bindTexture(
  gl: WebGLRenderingContext,
  unit: number,
  image: HTMLImageElement,
): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  return tex;
}

function initWebGLPortrait(
  canvas: HTMLCanvasElement,
  isCancelled: () => boolean,
): WebGLPortraitController | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: true,
  });
  if (!gl) return null;

  const compiled = createProgram(gl);
  if (!compiled) return null;
  const { program, vs, fs } = compiled;

  const buf = gl.createBuffer();
  if (!buf) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.useProgram(program);
  if (aPos >= 0) {
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  }

  const uDiffuse = gl.getUniformLocation(program, 'uDiffuse');
  const uDepth = gl.getUniformLocation(program, 'uDepth');
  const uMouse = gl.getUniformLocation(program, 'uMouse');
  const uLight = gl.getUniformLocation(program, 'uLight');
  const uTexel = gl.getUniformLocation(program, 'uTexel');

  const textures: WebGLTexture[] = [];
  let isDisposed = false;

  return {
    async loadTextures(diffuseSrc: string, depthSrc: string) {
      const [diffuseImg, depthImg] = await Promise.all([
        loadImage(diffuseSrc, isCancelled),
        loadImage(depthSrc, isCancelled),
      ]);
      if (isCancelled() || isDisposed || gl.isContextLost()) return;

      const diffuseTex = bindTexture(gl, 0, diffuseImg);
      const depthTex = bindTexture(gl, 1, depthImg);
      if (!diffuseTex || !depthTex) {
        if (diffuseTex) gl.deleteTexture(diffuseTex);
        if (depthTex) gl.deleteTexture(depthTex);
        throw new Error('Failed to allocate WebGL textures');
      }
      textures.push(diffuseTex, depthTex);

      gl.useProgram(program);
      if (uDiffuse) gl.uniform1i(uDiffuse, 0);
      if (uDepth) gl.uniform1i(uDepth, 1);
      if (uTexel) {
        gl.uniform2f(
          uTexel,
          2.5 / diffuseImg.naturalWidth,
          2.5 / diffuseImg.naturalHeight,
        );
      }
    },
    render(mx: number, my: number, lx: number, ly: number) {
      if (isDisposed || gl.isContextLost()) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      if (uMouse) gl.uniform2f(uMouse, mx, my);
      if (uLight) gl.uniform2f(uLight, lx, ly);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      if (isDisposed) return;
      isDisposed = true;
      for (const tex of textures) {
        gl.deleteTexture(tex);
      }
      textures.length = 0;
      gl.deleteBuffer(buf);
      gl.detachShader(program, vs);
      gl.detachShader(program, fs);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    },
  };
}

/**
 * Drives the WebGL 2.5D/3D depth-displacement portrait renderer and the
 * 4-plane #portrait-card HUD rig with 0.08 lerp, scroll lift, mobile idle float,
 * IntersectionObserver viewport gating, and graceful <img> fallback.
 */
export function usePortraitWebGL({
  heroRef,
  portraitCardRef,
  canvasRef,
  fallbackImgRef,
  isReducedMotion,
}: UsePortraitWebGLOptions): void {
  useEffect(() => {
    const heroEl = heroRef.current;
    const portraitCard = portraitCardRef.current;
    const canvas = canvasRef.current;
    const fallbackImg = fallbackImgRef.current;
    if (!portraitCard) return;

    const showFallback = () => {
      if (canvas) canvas.hidden = true;
      if (fallbackImg) fallbackImg.hidden = false;
    };

    const showWebGL = () => {
      if (canvas) canvas.hidden = false;
      if (fallbackImg) fallbackImg.hidden = true;
    };

    if (isReducedMotion) {
      showFallback();
      portraitCard.style.transform = '';
      return;
    }

    let disposed = false;
    let rafId: number | null = null;
    let heroVisible = true;
    let webglReady = false;
    let webgl: WebGLPortraitController | null = null;

    let targetNx = 0;
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;
    let targetLx = REST_LIGHT_X;
    let targetLy = REST_LIGHT_Y;
    let curLx = REST_LIGHT_X;
    let curLy = REST_LIGHT_Y;

    const stopRAF = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick3D = (now: number) => {
      if (disposed || isReducedMotion || document.hidden || !heroVisible) {
        rafId = null;
        return;
      }

      const isMobile =
        window.innerWidth < 768 ||
        window.matchMedia('(pointer: coarse)').matches;
      const scrollRatio = Math.min(
        window.scrollY / Math.max(window.innerHeight, 1),
        1,
      );
      const idleNx = isMobile ? Math.sin(now * 0.0014) * 0.55 : targetNx;
      const idleNy = isMobile ? Math.cos(now * 0.0011) * 0.42 : targetNy;
      const goalLx = isMobile
        ? REST_LIGHT_X + Math.sin(now * 0.0014) * 0.35
        : targetLx;
      const goalLy = isMobile
        ? REST_LIGHT_Y + Math.cos(now * 0.0011) * 0.25
        : targetLy;
      const idleFloat = isMobile ? Math.sin(now * 0.002) * 3 : 0;
      const scrollLift = scrollRatio * -6 + idleFloat;

      curNx += (idleNx - curNx) * LERP_FACTOR;
      curNy += (idleNy - curNy) * LERP_FACTOR;
      curLx += (goalLx - curLx) * LERP_FACTOR;
      curLy += (goalLy - curLy) * LERP_FACTOR;

      if (webglReady && webgl) {
        webgl.render(curNx, curNy, curLx, curLy);
      }

      const rotY = curNx * 8;
      const rotX = curNy * 6;
      portraitCard.style.transform = `translate3d(0, ${scrollLift.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      rafId = requestAnimationFrame(tick3D);
    };

    const ensureRunning = () => {
      if (
        !disposed &&
        !isReducedMotion &&
        !document.hidden &&
        heroVisible &&
        rafId === null
      ) {
        rafId = requestAnimationFrame(tick3D);
      }
    };

    let heroObserver: IntersectionObserver | null = null;
    const handleHeroMouseMove = (e: MouseEvent) => {
      if (!heroEl || isReducedMotion || window.innerWidth < 768) return;
      const r = heroEl.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      targetNx = Math.max(
        -1,
        Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1),
      );
      targetNy = -Math.max(
        -1,
        Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1),
      );
      targetLx = targetNx * 0.9 - 0.25;
      targetLy = targetNy * 0.75 + 0.25;
      ensureRunning();
    };

    const handleHeroMouseLeave = () => {
      targetNx = 0;
      targetNy = 0;
      targetLx = REST_LIGHT_X;
      targetLy = REST_LIGHT_Y;
    };

    if (heroEl) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0]?.isIntersecting ?? false;
          if (heroVisible) {
            ensureRunning();
          } else {
            stopRAF();
          }
        },
        { threshold: 0.01 },
      );
      heroObserver.observe(heroEl);
      heroEl.addEventListener('mousemove', handleHeroMouseMove, { passive: true });
      heroEl.addEventListener('mouseleave', handleHeroMouseLeave);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRAF();
      } else {
        ensureRunning();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      webglReady = false;
      showFallback();
    };

    if (canvas) {
      canvas.addEventListener('webglcontextlost', handleContextLost);
      webgl = initWebGLPortrait(canvas, () => disposed);
      if (webgl) {
        webgl
          .loadTextures(PORTRAIT_DIFFUSE_SRC, PORTRAIT_DEPTH_SRC)
          .then(() => {
            if (disposed || isReducedMotion) return;
            webglReady = true;
            showWebGL();
            webgl?.render(curNx, curNy, curLx, curLy);
            ensureRunning();
          })
          .catch(() => {
            if (!disposed) showFallback();
          });
      } else {
        showFallback();
      }
    } else {
      showFallback();
    }

    ensureRunning();

    return () => {
      disposed = true;
      stopRAF();
      if (heroObserver) heroObserver.disconnect();
      if (heroEl) {
        heroEl.removeEventListener('mousemove', handleHeroMouseMove);
        heroEl.removeEventListener('mouseleave', handleHeroMouseLeave);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (canvas) {
        canvas.removeEventListener('webglcontextlost', handleContextLost);
      }
      if (webgl) {
        webgl.dispose();
        webgl = null;
      }
      portraitCard.style.transform = '';
      showFallback();
    };
  }, [heroRef, portraitCardRef, canvasRef, fallbackImgRef, isReducedMotion]);
}
