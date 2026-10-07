'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SystemMotionVisual } from './SystemMotionVisual';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const BEATS = [
  {
    number: '01',
    code: 'SIGNAL_INTAKE',
    title: 'A better signal',
    kicker: 'Find the critical inflection point.',
    copy: 'Find the one decision, moment or customer journey where digital can create real movement.',
    tags: ['Edge Ingestion', 'Zero-Latency Feed', 'Signal Purity 99.9%'],
  },
  {
    number: '02',
    code: 'SYSTEM_REFLEX',
    title: 'The system responds',
    kicker: 'Connect logic, automation & brand.',
    copy: 'Connect experience, automation and brand so the work feels coherent from every angle.',
    tags: ['Neural Mesh', 'Autonomous Agents', 'Synchronized State'],
  },
  {
    number: '03',
    code: 'MOMENTUM_SCALE',
    title: 'Make momentum visible',
    kicker: 'Turn execution into compounding velocity.',
    copy: 'Launch something people can understand, use and return to as the business grows.',
    tags: ['Velocity Multiplier', 'Compounding Growth', 'High Availability'],
  },
] as const;

export function VisualScrollStory() {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0); // 0, 1, 2, or 3 for final convergence
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const sticky = stickyRef.current;
    if (!container || !sticky || typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=300%',
        pin: sticky,
        scrub: 0.4,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          if (p < 0.28) {
            setActiveStep(0);
          } else if (p < 0.58) {
            setActiveStep(1);
          } else if (p < 0.84) {
            setActiveStep(2);
          } else {
            setActiveStep(3); // Climax convergence
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="visuals"
      className="relative bg-[#020812] text-[#f4f8ff] overflow-visible border-b border-[rgba(192,219,255,0.12)]"
      style={{ minHeight: '320vh' }}
      aria-label="System in motion scroll story"
    >
      {/* Sticky Fullscreen 100vh Viewport */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-4 sm:px-8 lg:px-14 py-6 sm:py-8"
      >
        {/* Background Architectural Grid Lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(147,205,255,0.07) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(147,205,255,0.07) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />

        {/* Ambient Radial Glowing Aura */}
        <div
          className="pointer-events-none absolute top-1/4 -right-16 w-[40vw] h-[40vw] rounded-full blur-[140px] opacity-25 transition-all duration-700"
          style={{
            background:
              activeStep === 0
                ? 'radial-gradient(circle, #00d1ff, transparent 70%)'
                : activeStep === 1
                ? 'radial-gradient(circle, #4fffd0, transparent 70%)'
                : activeStep === 2
                ? 'radial-gradient(circle, #0066ff, transparent 70%)'
                : 'radial-gradient(circle, #4fffd0, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* ===================================================================== */}
        {/* TOP HUD: Header Bar with Telemetry Indicators                         */}
        {/* ===================================================================== */}
        <div className="relative z-10 w-full flex items-center justify-between border-b border-[rgba(192,219,255,0.12)] pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <div className="eyebrow">System in motion</div>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#4fffd0] animate-pulse" />
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#91a4bf]">
              LIVE MOTION TELEMETRY
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-[#91a4bf]">
            <span className="text-[#00d1ff]">
              {activeStep < 3
                ? `PHASE 0${activeStep + 1} // ${BEATS[activeStep].code}`
                : 'PHASE 04 // SYNTHESIS'}
            </span>
            <span className="hidden md:inline-block text-white/20">|</span>
            <span className="hidden md:inline-block text-white">
              SCRUB: {Math.round(scrollProgress * 100)}%
            </span>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* MAIN STAGE: Split Layout                                              */}
        {/* Left: Guaranteed Zero-Overlap Narrative                               */}
        {/* Right: Dynamic 60fps Motion Graphic Canvas Visualizer                 */}
        {/* ===================================================================== */}
        <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          
          {/* ------------------------------------------------------------------- */}
          {/* LEFT COLUMN: Narrative Engine (Only 1 Active Block = ZERO Overlap)  */}
          {/* ------------------------------------------------------------------- */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] flex items-center">
            
            {activeStep === 0 && (
              <article
                key="step-0"
                className="w-full flex flex-col justify-center animate-[fadeIn_0.35s_ease-out]"
              >
                <div className="flex items-baseline gap-3 mb-2 font-mono">
                  <span className="text-[clamp(28px,4vw,44px)] font-bold text-[#00d1ff]">
                    {BEATS[0].number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#4fffd0]">
                    // {BEATS[0].code}
                  </span>
                </div>
                <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-bold tracking-[-0.04em] leading-[1.05] text-white">
                  {BEATS[0].title}
                </h2>
                <p className="mt-3 font-mono text-[13px] sm:text-[14px] text-[#00d1ff] font-medium">
                  {BEATS[0].kicker}
                </p>
                <p className="mt-4 font-body text-[15px] sm:text-[17px] text-[#cad7e9] leading-relaxed max-w-lg">
                  {BEATS[0].copy}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  {BEATS[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-[rgba(0,209,255,0.08)] border border-[rgba(0,209,255,0.2)] text-[#00d1ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )}

            {activeStep === 1 && (
              <article
                key="step-1"
                className="w-full flex flex-col justify-center animate-[fadeIn_0.35s_ease-out]"
              >
                <div className="flex items-baseline gap-3 mb-2 font-mono">
                  <span className="text-[clamp(28px,4vw,44px)] font-bold text-[#4fffd0]">
                    {BEATS[1].number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#00d1ff]">
                    // {BEATS[1].code}
                  </span>
                </div>
                <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-bold tracking-[-0.04em] leading-[1.05] text-white">
                  {BEATS[1].title}
                </h2>
                <p className="mt-3 font-mono text-[13px] sm:text-[14px] text-[#4fffd0] font-medium">
                  {BEATS[1].kicker}
                </p>
                <p className="mt-4 font-body text-[15px] sm:text-[17px] text-[#cad7e9] leading-relaxed max-w-lg">
                  {BEATS[1].copy}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  {BEATS[1].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-[rgba(79,255,208,0.08)] border border-[rgba(79,255,208,0.2)] text-[#4fffd0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )}

            {activeStep === 2 && (
              <article
                key="step-2"
                className="w-full flex flex-col justify-center animate-[fadeIn_0.35s_ease-out]"
              >
                <div className="flex items-baseline gap-3 mb-2 font-mono">
                  <span className="text-[clamp(28px,4vw,44px)] font-bold text-white">
                    {BEATS[2].number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#4fffd0]">
                    // {BEATS[2].code}
                  </span>
                </div>
                <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-bold tracking-[-0.04em] leading-[1.05] text-white">
                  {BEATS[2].title}
                </h2>
                <p className="mt-3 font-mono text-[13px] sm:text-[14px] text-[#00d1ff] font-medium">
                  {BEATS[2].kicker}
                </p>
                <p className="mt-4 font-body text-[15px] sm:text-[17px] text-[#cad7e9] leading-relaxed max-w-lg">
                  {BEATS[2].copy}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                  {BEATS[2].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-[rgba(0,209,255,0.08)] border border-[rgba(0,209,255,0.2)] text-[#00d1ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )}

            {activeStep === 3 && (
              <div
                key="step-3"
                className="w-full flex flex-col justify-center animate-[fadeIn_0.35s_ease-out]"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4fffd0] mb-2 font-semibold">
                  SYNTHESIS // ARCHITECTURAL CONVERGENCE
                </span>
                <p className="font-display text-[clamp(26px,3.8vw,48px)] font-bold tracking-[-0.035em] leading-[1.1] text-white text-gradient">
                  A connected business feels faster because its signals can move.
                </p>
                <p className="mt-4 font-body text-[15px] sm:text-[16px] text-[#cad7e9] max-w-lg leading-relaxed">
                  Strategy, technology, design and growth operating as a single unified circuit with compounding velocity.
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <Link
                    href="#contact"
                    className="header-cta inline-flex items-center gap-2"
                  >
                    <span>Discuss Your System</span>
                    <span className="font-mono text-xs">→</span>
                  </Link>
                </div>
              </div>
            )}

          </div>

          {/* ------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: 60fps Dynamic Motion Graphic Canvas Engine            */}
          {/* ------------------------------------------------------------------- */}
          <div className="lg:col-span-7">
            <SystemMotionVisual
              activeStep={activeStep}
              scrollProgress={scrollProgress}
            />
          </div>

        </div>

        {/* ===================================================================== */}
        {/* BOTTOM HUD: Scrubber Rail & Interactive Chapter Markers               */}
        {/* ===================================================================== */}
        <div className="relative z-10 w-full flex items-center justify-between pt-3 sm:pt-4 border-t border-[rgba(192,219,255,0.12)]">
          {/* Chapter Markers */}
          <div className="flex items-center gap-4 sm:gap-6 font-mono text-[11px]">
            {BEATS.map((beat, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <button
                  type="button"
                  key={beat.number}
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center gap-2 transition-colors duration-300 ${
                    isCurrent ? 'text-[#4fffd0]' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      isCurrent ? 'bg-[#4fffd0] scale-125' : 'bg-slate-600'
                    }`}
                  />
                  <span className="font-bold">{beat.number}</span>
                  <span className="hidden md:inline">{beat.title}</span>
                </button>
              );
            })}
            {/* Climax Button */}
            <button
              type="button"
              onClick={() => setActiveStep(3)}
              className={`flex items-center gap-2 transition-colors duration-300 ${
                activeStep === 3 ? 'text-[#4fffd0]' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  activeStep === 3 ? 'bg-[#4fffd0] scale-125' : 'bg-slate-600'
                }`}
              />
              <span className="font-bold">04</span>
              <span className="hidden md:inline">Synthesis</span>
            </button>
          </div>

          {/* Interactive Scrub Meter */}
          <div className="flex items-center gap-3 font-mono text-[11px] text-[#91a4bf]">
            <span className="hidden sm:inline">SCROLL TO ADVANCE</span>
            <div className="w-24 sm:w-36 h-1 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0066ff] via-[#00d1ff] to-[#4fffd0] transition-all duration-75"
                style={{ width: `${Math.max(scrollProgress * 100, 4)}%` }}
              />
            </div>
            <span className="text-[#4fffd0] font-bold">
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
