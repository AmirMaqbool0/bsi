'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';

interface HeroVisualProps {
  /** 0 → 1 scroll progress of the hero sequence (written by the Hero ScrollTrigger). */
  progress: MutableRefObject<number>;
  /** Scroll velocity (px/s), adds rotational energy. */
  velocity?: MutableRefObject<number>;
  className?: string;
}

const TAU = Math.PI * 2;

/** Shared ecosystem geometry so DOM labels can sit exactly on the canvas anchor nodes. */
export const RING_X = 1.32;
export const RING_Y = 0.8;
export const ringAngle = (c: number, count = 8) =>
  (c / count) * TAU - Math.PI / 2;
export const heroRadius = (w: number, h: number, p: number, small = false) => {
  const m = smooth(0.5, 0.92, p);
  const r = Math.min(w, h) * (small ? 0.4 : 0.36) * (1 + p * 0.45 - m * 0.15);
  // Cap the formed ring only when it would not fit (tablets, short screens):
  // room for labels at the sides, the navbar above and label + caption below.
  const fit = Math.min(
    (w / 2 - 96) / RING_X,
    (h / 2 - (105 + 0.045 * h)) / RING_Y
  );
  return Math.min(r, r + (fit - r) * m);
};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * "Signal sphere" — a lightweight canvas-2D point architecture (no WebGL dependency).
 * A Fibonacci lattice of nodes with fixed neighbour links, orbit rings carrying data packets,
 * and eight anchor nodes. On scroll the lattice expands and reorganises into eight clusters:
 * the hero literally becomes the service ecosystem.
 */
export function HeroVisual({
  progress,
  velocity,
  className = '',
}: HeroVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const small = window.matchMedia('(max-width: 679px)').matches;
    const N = small ? 380 : 820;
    const CLUSTERS = 8;

    // --- geometry -----------------------------------------------------------
    const base = new Float32Array(N * 3);
    const target = new Float32Array(N * 3);
    const cluster = new Uint8Array(N);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      base[i * 3] = Math.cos(th) * r;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = Math.sin(th) * r;
      // Cluster target: 8 nodes on a ring, each a small jittered sphere.
      const c = i % CLUSTERS;
      cluster[i] = c;
      const a = ringAngle(c);
      const jr = 0.1 + Math.random() * 0.12;
      const ju = Math.random() * TAU;
      const jv = Math.acos(2 * Math.random() - 1);
      target[i * 3] = Math.cos(a) * RING_X + Math.sin(jv) * Math.cos(ju) * jr;
      target[i * 3 + 1] =
        Math.sin(a) * RING_Y + Math.sin(jv) * Math.sin(ju) * jr;
      target[i * 3 + 2] = Math.cos(jv) * jr;
    }
    // Two nearest neighbours per node (computed once).
    const links: number[] = [];
    for (let i = 0; i < N; i++) {
      let b1 = -1,
        b2 = -1,
        d1 = 9,
        d2 = 9;
      const x = base[i * 3],
        y = base[i * 3 + 1],
        z = base[i * 3 + 2];
      for (let j = 0; j < N; j++) {
        if (j === i) continue;
        const dx = base[j * 3] - x,
          dy = base[j * 3 + 1] - y,
          dz = base[j * 3 + 2] - z;
        const d = dx * dx + dy * dy + dz * dz;
        if (d < d1) {
          d2 = d1;
          b2 = b1;
          d1 = d;
          b1 = j;
        } else if (d < d2) {
          d2 = d;
          b2 = j;
        }
      }
      if (b1 > i) links.push(i, b1);
      if (b2 > i) links.push(i, b2);
    }
    const anchors = Array.from({ length: CLUSTERS }, (_, c) =>
      Math.floor((N / CLUSTERS) * c + N / 16)
    );

    const px = new Float32Array(N);
    const py = new Float32Array(N);
    const pz = new Float32Array(N);

    // --- sizing ---------------------------------------------------------------
    let w = 0,
      h = 0,
      dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // --- input ------------------------------------------------------------------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // --- render -----------------------------------------------------------------
    let rot = 0;
    let energy = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = progress.current;
      const m = smooth(0.5, 0.92, p);
      const v = Math.abs(velocity?.current ?? 0);
      energy += (Math.min(v / 2500, 1.2) - energy) * 0.06;
      rot += dt * (0.07 + energy * 0.9) * (1 - m * 0.85);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const ry = rot + mouse.x * 0.35;
      const rx = 0.32 + mouse.y * 0.22;
      const cy = Math.cos(ry),
        sy = Math.sin(ry),
        cx = Math.cos(rx),
        sx = Math.sin(rx);
      const R = heroRadius(w, h, p, small);
      const ox = w / 2 + mouse.x * 14;
      const oy = h / 2 + mouse.y * 10;
      const breathe = 1 + Math.sin(now * 0.0007) * 0.012;

      for (let i = 0; i < N; i++) {
        const k = i * 3;
        // Sphere position rotated in 3D.
        let x = base[k],
          y = base[k + 1],
          z = base[k + 2];
        const x1 = x * cy - z * sy;
        let z1 = x * sy + z * cy;
        const y1 = y * cx - z1 * sx;
        z1 = y * sx + z1 * cx;
        // Cluster position (gentle wobble only).
        const tx = target[k],
          ty = target[k + 1],
          tz = target[k + 2];
        const wob = Math.sin(now * 0.001 + cluster[i]) * 0.02;
        x = x1 + (tx + wob - x1) * m;
        y = y1 + (ty - wob - y1) * m;
        const zz = z1 + (tz - z1) * m;
        const f = 2.8 / (2.8 - zz);
        px[i] = ox + x * R * f * breathe;
        py[i] = oy + y * R * f * breathe;
        pz[i] = zz;
      }

      ctx.clearRect(0, 0, w, h);

      // Orbit rings with travelling packets (fade out as the ecosystem forms).
      const ringAlpha = 0.5 * (1 - m);
      if (ringAlpha > 0.01) {
        for (let r = 0; r < 2; r++) {
          const tilt = r === 0 ? 0.28 : -0.5;
          const rr = R * (r === 0 ? 1.32 : 1.55);
          ctx.save();
          ctx.translate(ox, oy);
          ctx.rotate(tilt + mouse.x * 0.05);
          ctx.scale(1, 0.26);
          ctx.beginPath();
          ctx.arc(0, 0, rr, 0, TAU);
          ctx.restore();
          ctx.strokeStyle = `rgba(120, 180, 255, ${ringAlpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          // packet
          const a = now * (r === 0 ? 0.00035 : -0.00025) + r * 2;
          const lx = Math.cos(a) * rr,
            ly = Math.sin(a) * rr * 0.26;
          const ct = Math.cos(tilt + mouse.x * 0.05),
            st = Math.sin(tilt + mouse.x * 0.05);
          const qx = ox + lx * ct - ly * st,
            qy = oy + lx * st + ly * ct;
          const g = ctx.createRadialGradient(qx, qy, 0, qx, qy, 14);
          g.addColorStop(0, `rgba(79, 255, 208, ${ringAlpha * 1.6})`);
          g.addColorStop(1, 'rgba(79, 255, 208, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(qx - 14, qy - 14, 28, 28);
        }
      }

      // Links, batched into depth buckets to minimise state changes.
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        for (let l = 0; l < links.length; l += 2) {
          const i = links[l],
            j = links[l + 1];
          const depth = (pz[i] + pz[j]) * 0.5;
          const bucket = depth < -0.33 ? 0 : depth < 0.33 ? 1 : 2;
          if (bucket !== b) continue;
          if (m > 0.5 && cluster[i] !== cluster[j]) continue;
          ctx.moveTo(px[i], py[i]);
          ctx.lineTo(px[j], py[j]);
        }
        const alpha = [0.05, 0.11, 0.2][b] * (1 - m * 0.4);
        ctx.strokeStyle =
          b === 2
            ? `rgba(0, 209, 255, ${alpha})`
            : `rgba(80, 140, 255, ${alpha})`;
        ctx.lineWidth = b === 2 ? 0.9 : 0.6;
        ctx.stroke();
      }

      // Nodes.
      for (let i = 0; i < N; i++) {
        const d = (pz[i] + 1) * 0.5; // 0 far → 1 near
        const s = 0.6 + d * 1.5;
        const a = 0.18 + d * 0.75;
        ctx.fillStyle =
          d > 0.72
            ? `rgba(232, 246, 255, ${a})`
            : d > 0.4
              ? `rgba(0, 209, 255, ${a})`
              : `rgba(0, 102, 255, ${a})`;
        ctx.fillRect(px[i] - s / 2, py[i] - s / 2, s, s);
      }

      // Anchor nodes — the eight capabilities.
      for (let c = 0; c < CLUSTERS; c++) {
        const i = anchors[c];
        const ax =
          m > 0
            ? px[i] + (ox + Math.cos(ringAngle(c)) * RING_X * R - px[i]) * m
            : px[i];
        const ay =
          m > 0
            ? py[i] + (oy + Math.sin(ringAngle(c)) * RING_Y * R - py[i]) * m
            : py[i];
        const d = (pz[i] + 1) * 0.5;
        const vis = Math.max(d, m);
        const pulse = 0.5 + Math.sin(now * 0.002 + c) * 0.5;
        const rad = 10 + pulse * 6 + m * 10;
        const g = ctx.createRadialGradient(ax, ay, 0, ax, ay, rad);
        g.addColorStop(0, `rgba(79, 255, 208, ${0.55 * vis})`);
        g.addColorStop(1, 'rgba(79, 255, 208, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(ax - rad, ay - rad, rad * 2, rad * 2);
        ctx.fillStyle = `rgba(220, 255, 245, ${0.9 * vis})`;
        ctx.beginPath();
        ctx.arc(ax, ay, 1.8 + m * 1.2, 0, TAU);
        ctx.fill();
        // Spokes to the core when the ecosystem is formed.
        if (m > 0.05) {
          ctx.strokeStyle = `rgba(0, 209, 255, ${0.22 * m})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 6]);
          ctx.lineDashOffset = -now * 0.02;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ax, ay);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      if (m > 0.05) {
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, R * 0.5);
        g.addColorStop(0, `rgba(0, 102, 255, ${0.35 * m})`);
        g.addColorStop(1, 'rgba(0, 102, 255, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(ox - R, oy - R, R * 2, R * 2);
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Only animate while visible on screen and the tab is active.
    let onScreen = true;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden || !onScreen ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    if (reduced) draw(performance.now());
    else start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
    };
  }, [progress, velocity]);

  return (
    <canvas
      ref={canvasRef}
      className={`hero-visual ${className}`}
      aria-hidden="true"
    />
  );
}
