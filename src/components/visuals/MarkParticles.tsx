'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';

interface MarkParticlesProps {
  /** 0 → 1 scroll progress: assembled mark → dispersed signal field. */
  progress: MutableRefObject<number>;
  className?: string;
}

const MARK_SRC = '/brand/bsi-mark-512.webp';
const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * "Fragments forming the mark" — scattered signal points assemble into the BSi monogram
 * (sampled from the official logo artwork), breathe subtly, part around the cursor and
 * disperse again on scroll. Same canvas-2D point language as the home hero sphere.
 */
export function MarkParticles({
  progress,
  className = '',
}: MarkParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const small = window.matchMedia('(max-width: 679px)').matches;
    const MAX = small ? 520 : 1100;

    let tx = new Float32Array(0); // target (mark) positions, normalised -1..1
    let ty = new Float32Array(0);
    let sx = new Float32Array(0); // scattered start positions
    let sy = new Float32Array(0);
    let sz = new Float32Array(0);
    let seed = new Float32Array(0);
    let n = 0;
    let aspect = 1.6;
    let ready = false;

    // Sample the logo's alpha channel into target points.
    const img = new Image();
    img.decoding = 'async';
    img.src = MARK_SRC;
    img.onload = () => {
      const W = 220;
      const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return;
      o.drawImage(img, 0, 0, W, H);
      const data = o.getImageData(0, 0, W, H).data;
      const pts: number[] = [];
      for (let y = 0; y < H; y += 2) {
        for (let x = 0; x < W; x += 2) {
          if (data[(y * W + x) * 4 + 3] > 140) pts.push(x, y);
        }
      }
      const total = pts.length / 2;
      const step = Math.max(1, total / MAX);
      const chosen: number[] = [];
      for (let i = 0; i < total; i += step) chosen.push(Math.floor(i));
      n = chosen.length;
      tx = new Float32Array(n);
      ty = new Float32Array(n);
      sx = new Float32Array(n);
      sy = new Float32Array(n);
      sz = new Float32Array(n);
      seed = new Float32Array(n);
      aspect = W / H;
      chosen.forEach((k, i) => {
        tx[i] = ((pts[k * 2] / W) * 2 - 1) * aspect * 0.5;
        ty[i] = ((pts[k * 2 + 1] / H) * 2 - 1) * 0.5;
        const a = Math.random() * TAU;
        const r = 0.6 + Math.random() * 1.1;
        sx[i] = Math.cos(a) * r * 1.4;
        sy[i] = Math.sin(a) * r * 0.9;
        sz[i] = Math.random() * 2 - 1;
        seed[i] = Math.random() * TAU;
      });
      ready = true;
      if (reduced) draw(performance.now());
    };

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: -9999, y: -9999, sx: 0, sy: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const t0 = performance.now();
    let raf = 0;
    let running = false;

    function draw(now: number) {
      ctx!.clearRect(0, 0, w, h);
      if (!ready) {
        if (running) raf = requestAnimationFrame(draw);
        return;
      }
      const t = (now - t0) / 1000;
      const assemble = reduced ? 1 : easeOut(clamp((t - 0.2) / 2.6));
      const p = progress.current;
      const disperse = easeOut(clamp(p * 1.25));
      // Fit the whole monogram inside the canvas (x spans `aspect`, y spans 1 unit).
      const markW = Math.min(w * 0.82, h * 0.7 * aspect);
      const scale = markW / aspect;
      const cx = w / 2;
      const cy = h / 2;
      mouse.sx += ((mouse.x / w) * 2 - 1 - mouse.sx) * 0.04;
      mouse.sy += ((mouse.y / h) * 2 - 1 - mouse.sy) * 0.04;
      const tilt = mouse.x > -9000 ? mouse.sx * 0.08 : 0;

      // soft core glow
      const g = ctx!.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.55);
      g.addColorStop(
        0,
        `rgba(0, 102, 255, ${0.22 * assemble * (1 - disperse * 0.7)})`
      );
      g.addColorStop(1, 'rgba(0, 102, 255, 0)');
      ctx!.fillStyle = g;
      ctx!.fillRect(0, 0, w, h);

      for (let i = 0; i < n; i++) {
        const k = clamp(assemble * 1.15 - (seed[i] / TAU) * 0.15);
        const breathe = Math.sin(t * 0.9 + seed[i]) * 0.006;
        // assembled position (with slight 3D tilt toward the cursor)
        let x = tx[i] + breathe;
        let y = ty[i] + Math.cos(t * 0.8 + seed[i]) * 0.004;
        x += tilt * y;
        // scattered fragments → mark → dispersed field
        const fx = sx[i] * (1 + disperse * 0.9);
        const fy = sy[i] * (1 + disperse * 0.9);
        const mix = k * (1 - disperse);
        x = fx + (x - fx) * mix;
        y = fy + (y - fy) * mix;
        let px = cx + x * scale;
        let py = cy + y * scale;
        // part around the cursor
        const dx = px - mouse.x;
        const dy = py - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 9000) {
          const f = (1 - d2 / 9000) * 18;
          const d = Math.sqrt(d2) || 1;
          px += (dx / d) * f;
          py += (dy / d) * f;
        }
        const depth = (sz[i] + 1) / 2;
        const settled = mix;
        const size = 1 + settled * 0.9 + depth * 0.6;
        const alpha = 0.25 + settled * 0.6 + depth * 0.15;
        ctx!.fillStyle =
          settled > 0.85
            ? `rgba(232, 246, 255, ${alpha})`
            : depth > 0.5
              ? `rgba(0, 209, 255, ${alpha})`
              : `rgba(0, 102, 255, ${alpha})`;
        ctx!.fillRect(px - size / 2, py - size / 2, size, size);
      }

      // travelling signal across the mark
      if (assemble > 0.95 && disperse < 0.5) {
        const sxp = cx + Math.sin(t * 0.6) * scale * 0.45;
        const sg = ctx!.createRadialGradient(sxp, cy, 0, sxp, cy, 60);
        sg.addColorStop(0, `rgba(79, 255, 208, ${0.18 * (1 - disperse * 2)})`);
        sg.addColorStop(1, 'rgba(79, 255, 208, 0)');
        ctx!.fillStyle = sg;
        ctx!.fillRect(sxp - 60, cy - 60, 120, 120);
      }

      if (running) raf = requestAnimationFrame(draw);
    }

    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden || !onScreen ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      img.onload = null;
    };
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      className={`mark-particles ${className}`}
      aria-hidden="true"
    />
  );
}
