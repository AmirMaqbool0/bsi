'use client';

import React, { useEffect, useRef } from 'react';

interface SystemMotionVisualProps {
  activeStep: number; // 0, 1, 2, 3
  scrollProgress: number; // 0 to 1
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  alpha: number;
  angle: number;
  dist: number;
  speed: number;
}

export function SystemMotionVisual({
  activeStep,
  scrollProgress,
}: SystemMotionVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const stateRef = useRef({ activeStep, scrollProgress });

  useEffect(() => {
    stateRef.current = { activeStep, scrollProgress };
  }, [activeStep, scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const PARTICLE_COUNT = 90;
    const particles: Particle[] = [];
    const colors = ['#00d1ff', '#4fffd0', '#3b82f6', '#ffffff'];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
      const dist = 40 + Math.random() * 160;
      particles.push({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        z: Math.random() * 200 - 100,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        vz: (Math.random() - 0.5) * 1.5,
        radius: 1.5 + Math.random() * 2.2,
        color: colors[i % colors.length],
        alpha: 0.3 + Math.random() * 0.7,
        angle,
        dist,
        speed: 0.01 + Math.random() * 0.02,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.016;
      const { activeStep: currentStep, scrollProgress: progress } = stateRef.current;

      // Background clear with dark navy gradient feel
      ctx.fillStyle = '#030a16';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Draw subtle background cybernetic grid
      ctx.strokeStyle = 'rgba(0, 209, 255, 0.06)';
      ctx.lineWidth = 1;
      const gridSize = 32;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Ambient radial core glow
      const glowGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 220);
      if (currentStep === 0) {
        glowGrad.addColorStop(0, 'rgba(0, 209, 255, 0.25)');
        glowGrad.addColorStop(0.5, 'rgba(0, 102, 255, 0.08)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (currentStep === 1) {
        glowGrad.addColorStop(0, 'rgba(79, 255, 208, 0.28)');
        glowGrad.addColorStop(0.5, 'rgba(0, 209, 255, 0.09)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (currentStep === 2) {
        glowGrad.addColorStop(0, 'rgba(0, 209, 255, 0.32)');
        glowGrad.addColorStop(0.5, 'rgba(79, 255, 208, 0.12)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        glowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        glowGrad.addColorStop(0.4, 'rgba(79, 255, 208, 0.2)');
        glowGrad.addColorStop(0.8, 'rgba(0, 209, 255, 0.08)');
        glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Radar / Concentric HUD Rings in Center
      const ringRadiusBase = Math.min(width, height) * 0.32;

      // Outer dashed track
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.15);
      ctx.strokeStyle = 'rgba(0, 209, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, ringRadiusBase * 1.15, 0, Math.PI * 2);
      ctx.stroke();

      // Middle counter-rotating ring
      ctx.rotate(-time * 0.35);
      ctx.strokeStyle = 'rgba(79, 255, 208, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([16, 24, 4, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, ringRadiusBase * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // STATE-SPECIFIC RENDERING
      if (currentStep === 0) {
        // =====================================================================
        // MODE 0: SIGNAL_INTAKE (Incoming Laser Splines & Vortex Inflow)
        // =====================================================================
        // Inflow pulses toward center
        particles.forEach((p, idx) => {
          p.dist -= (1.2 + (idx % 3) * 0.4);
          if (p.dist < 15) {
            p.dist = ringRadiusBase * 1.3 + Math.random() * 40;
            p.angle = Math.random() * Math.PI * 2;
          }
          p.angle += p.speed * 0.8;

          const px = cx + Math.cos(p.angle) * p.dist;
          const py = cy + Math.sin(p.angle) * p.dist * 0.7; // elliptical tilt

          // Draw laser streak towards center
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = Math.min(p.alpha, (p.dist / (ringRadiusBase * 1.3)));
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          const nextDist = p.dist - 14;
          const nx = cx + Math.cos(p.angle + 0.05) * nextDist;
          const ny = cy + Math.sin(p.angle + 0.05) * nextDist * 0.7;
          ctx.lineTo(nx, ny);
          ctx.stroke();

          // Particle head
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Ingestion Center Core (Aperture)
        const pulse = Math.sin(time * 4) * 4;
        ctx.fillStyle = 'rgba(0, 209, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(cx, cy, 28 + pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#00d1ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();

        // Expanding sonar pulse waves
        const sonarR = ((time * 40) % (ringRadiusBase * 1.2));
        ctx.strokeStyle = `rgba(0, 209, 255, ${Math.max(0, 1 - sonarR / (ringRadiusBase * 1.2)) * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, sonarR, 0, Math.PI * 2);
        ctx.stroke();

      } else if (currentStep === 1) {
        // =====================================================================
        // MODE 1: SYSTEM_REFLEX (Neural Lattice & Interconnected Synaptic Mesh)
        // =====================================================================
        const rotY = time * 0.6;
        const rotX = Math.sin(time * 0.3) * 0.4;
        const nodes: { x: number; y: number; z: number; color: string; r: number }[] = [];

        particles.slice(0, 48).forEach((p, idx) => {
          // 3D sphere coordinate rotation
          const theta = p.angle;
          const phi = (idx / 48) * Math.PI;
          const rad = ringRadiusBase * 0.75;

          let nx = rad * Math.sin(phi) * Math.cos(theta + rotY);
          let ny = rad * Math.sin(phi) * Math.sin(theta + rotY);
          let nz = rad * Math.cos(phi);

          // Rotate X
          const y2 = ny * Math.cos(rotX) - nz * Math.sin(rotX);
          const z2 = ny * Math.sin(rotX) + nz * Math.cos(rotX);

          // Project to 2D
          const fov = 350;
          const scale = fov / (fov + z2);
          const projX = cx + nx * scale;
          const projY = cy + y2 * scale;

          nodes.push({ x: projX, y: projY, z: z2, color: p.color, r: p.radius * scale });
        });

        // Draw connections between close nodes
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 75) {
              const alpha = (1 - dist / 75) * 0.35;
              ctx.strokeStyle = `rgba(79, 255, 208, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }

        // Draw nodes
        nodes.forEach((n) => {
          ctx.fillStyle = n.color;
          ctx.globalAlpha = Math.max(0.2, (n.z + 150) / 300);
          ctx.beginPath();
          ctx.arc(n.x, n.y, Math.max(1, n.r), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Pulsing central neural node
        ctx.fillStyle = '#4fffd0';
        ctx.shadowColor = '#4fffd0';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(cx, cy, 7 + Math.sin(time * 6) * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

      } else if (currentStep === 2) {
        // =====================================================================
        // MODE 2: MOMENTUM_SCALE (High-Velocity Accelerator & Particle Streaks)
        // =====================================================================
        const tilt = 0.45;
        particles.forEach((p, idx) => {
          p.angle += (p.speed * 2.8 + (idx % 4) * 0.02);
          const r = ringRadiusBase * (0.4 + (idx % 5) * 0.18);
          const px = cx + Math.cos(p.angle) * r;
          const py = cy + Math.sin(p.angle) * r * tilt;

          // Velocity tail
          const tailLen = 0.35;
          const tx = cx + Math.cos(p.angle - tailLen) * r;
          const ty = cy + Math.sin(p.angle - tailLen) * r * tilt;

          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          grad.addColorStop(1, p.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = p.radius * 1.4;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          // Particle Head
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Orbit speed lanes
        [0.4, 0.65, 0.9, 1.15].forEach((mult, i) => {
          ctx.strokeStyle = `rgba(0, 209, 255, ${0.12 + i * 0.05})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, ringRadiusBase * mult, ringRadiusBase * mult * tilt, 0, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Core Reactor
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#00d1ff';
        ctx.shadowBlur = 25;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

      } else {
        // =====================================================================
        // MODE 3: FULL CONVERGENCE CLIMAX (Harmonic Double-Helix & Energy Core)
        // =====================================================================
        const helixSpeed = time * 2;
        particles.forEach((p, idx) => {
          const t = (idx / particles.length) * Math.PI * 4 + helixSpeed;
          const hRadius = ringRadiusBase * (0.7 + Math.sin(t * 2) * 0.2);
          const px = cx + Math.cos(t) * hRadius;
          const py = cy + Math.sin(t * 2) * (hRadius * 0.45);

          ctx.fillStyle = idx % 2 === 0 ? '#4fffd0' : '#00d1ff';
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(px, py, p.radius * 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Radiant multi-ring harmonic sphere
        for (let ring = 0; ring < 4; ring++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(time * (0.3 + ring * 0.2) * (ring % 2 === 0 ? 1 : -1));
          ctx.strokeStyle = ring % 2 === 0 ? 'rgba(79, 255, 208, 0.4)' : 'rgba(0, 209, 255, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, ringRadiusBase * (0.5 + ring * 0.18), ringRadiusBase * 0.25, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Blazing Harmonic Core
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#4fffd0';
        ctx.shadowBlur = 35;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Live Audio / Signal Waveform Oscilloscope at Bottom of Canvas
      const waveY = height - 28;
      ctx.strokeStyle = currentStep === 1 ? '#4fffd0' : '#00d1ff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const sliceWidth = width / 60;
      for (let i = 0; i <= 60; i++) {
        const x = i * sliceWidth;
        const freq = (i * 0.2) + time * 6;
        const amp = 8 * Math.sin(freq) * Math.cos(time * 2 + i * 0.1);
        const y = waveY + amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const stepMeta = [
    {
      code: 'STAGE 01 // SIGNAL_INTAKE',
      tag: 'INFLOW FREQUENCY: 99.8%',
      metricLabel: 'Ingest Latency',
      metricVal: '8.4 ms',
      status: 'RECEIVING SIGNALS',
    },
    {
      code: 'STAGE 02 // NEURAL_REFLEX',
      tag: 'SYNAPSE MESH: SYNCHRONIZED',
      metricLabel: 'Orchestration Mesh',
      metricVal: '14 Active Nodes',
      status: 'AUTONOMOUS REFLEX',
    },
    {
      code: 'STAGE 03 // MOMENTUM_SCALE',
      tag: 'ACCELERATOR: ACTIVE 4.2×',
      metricLabel: 'Throughput Lift',
      metricVal: '+410% GAIN',
      status: 'MAX VELOCITY',
    },
    {
      code: 'STAGE 04 // FULL CONVERGENCE',
      tag: 'HARMONIC LOCK: 100%',
      metricLabel: 'System Cohesion',
      metricVal: 'UNIFIED ARCHITECTURE',
      status: 'ZERO RESISTANCE',
    },
  ][activeStep] || {
    code: 'SYSTEM ONLINE',
    tag: 'STABLE',
    metricLabel: 'State',
    metricVal: 'ACTIVE',
    status: 'ONLINE',
  };

  return (
    <div className="relative w-full aspect-[16/11] min-h-[340px] sm:min-h-[420px] rounded-2xl bg-gradient-to-br from-[#061226] via-[#020812] to-[#040e1f] border border-[rgba(0,209,255,0.25)] shadow-[0_20px_60px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between">
      {/* 60fps Dynamic Motion Graphic Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Futuristic Glass HUD Overlays */}
      {/* TOP HUD BAR */}
      <div className="relative z-10 w-full flex items-center justify-between px-5 pt-4">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#00d1ff]">
          <span className="w-2 h-2 rounded-full bg-[#4fffd0] animate-ping" />
          <span className="font-bold tracking-wider">{stepMeta.code}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#91a4bf]">
          <span className="bg-[rgba(0,209,255,0.12)] border border-[rgba(0,209,255,0.25)] px-2 py-0.5 rounded text-[#4fffd0]">
            60 FPS LIVE ENGINE
          </span>
        </div>
      </div>

      {/* CENTER HUD RETICLE CORNERS */}
      <div className="pointer-events-none absolute inset-x-8 inset-y-14 border border-[rgba(0,209,255,0.08)] rounded-lg">
        <span className="absolute top-0 left-0 -translate-x-1 -translate-y-1 text-[#00d1ff]/40 font-mono text-[9px]">+</span>
        <span className="absolute top-0 right-0 translate-x-1 -translate-y-1 text-[#00d1ff]/40 font-mono text-[9px]">+</span>
        <span className="absolute bottom-0 left-0 -translate-x-1 translate-y-1 text-[#00d1ff]/40 font-mono text-[9px]">+</span>
        <span className="absolute bottom-0 right-0 translate-x-1 translate-y-1 text-[#00d1ff]/40 font-mono text-[9px]">+</span>
      </div>

      {/* BOTTOM TELEMETRY BAR */}
      <div className="relative z-10 w-full p-4 sm:p-5 bg-gradient-to-t from-[#020812]/95 via-[#020812]/75 to-transparent border-t border-[rgba(0,209,255,0.15)] backdrop-blur-xs flex items-center justify-between font-mono">
        <div>
          <div className="text-[10px] text-[#91a4bf] uppercase tracking-wider">
            {stepMeta.metricLabel}
          </div>
          <div className="text-[14px] sm:text-[16px] font-bold text-[#4fffd0] mt-0.5">
            {stepMeta.metricVal}
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] text-[#91a4bf] uppercase tracking-wider">
            SYSTEM TELEMETRY
          </div>
          <div className="text-[12px] sm:text-[13px] font-bold text-[#00d1ff] mt-0.5 flex items-center justify-end gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d1ff]" />
            {stepMeta.status}
          </div>
        </div>
      </div>
    </div>
  );
}
