'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { SELECTED_WORK } from '@/data/work';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function SelectedWorkRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (!railRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = railRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (scrollLeft / maxScroll) * 100)));
    }
  };

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollBy = (offset: number) => {
    if (railRef.current) {
      railRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 bg-[#F6F9FD] overflow-hidden border-b border-[rgba(16,38,72,0.08)]"
      style={{
        backgroundImage: `
          radial-gradient(60% 50% at 0% 20%, rgba(163,201,242,.40), transparent 55%),
          radial-gradient(70% 60% at 100% 80%, rgba(178,214,245,.35), transparent 55%)
        `,
      }}
      aria-label="Selected Work"
    >
      <div className="site-container relative z-10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-[12px] font-600 uppercase tracking-[0.16em] text-[#1E6FB8] mb-3">
            Selected Work
          </p>
          <h2 className="text-section-h2 text-[#0A1424]">
            Shipped, measured, still running.
          </h2>
        </ScrollReveal>

        {/* Right Header Navigation & Link */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[rgba(16,38,72,0.12)] shadow-2xs font-body text-[14px] font-500 text-[#1E6FB8] hover:text-[#123F73] hover:border-[#1E5FA8]/40 hover:shadow-xs transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1E5FA8]"
          >
            <span>All case studies</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>

          {/* Chevrons */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-400)}
              aria-label="Scroll left in case studies"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(16,38,72,0.12)] bg-white/95 text-[#0A1424] shadow-2xs transition-all hover:bg-[#F2F5F9] hover:border-[#1E5FA8]/40 hover:text-[#1E5FA8] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E5FA8]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollBy(400)}
              aria-label="Scroll right in case studies"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(16,38,72,0.12)] bg-white/95 text-[#0A1424] shadow-2xs transition-all hover:bg-[#F2F5F9] hover:border-[#1E5FA8]/40 hover:text-[#1E5FA8] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E5FA8]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Rail bleeding past viewport edges */}
      <div
        ref={railRef}
        className="w-full flex gap-6 overflow-x-auto snap-x snap-proximity scrollbar-none px-6 sm:px-12 md:px-16 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {SELECTED_WORK.map((project) => (
          <div
            key={project.id}
            className="shrink-0 snap-start select-none w-[min(82vw,360px)] sm:w-auto"
          >
            <div
              className="h-full flex flex-col justify-between rounded-[18px] bg-white border border-[rgba(16,38,72,0.12)] shadow-[0_1px_2px_rgba(16,38,72,.05),0_14px_30px_-22px_rgba(16,38,72,.35)] overflow-hidden transition-all duration-300 hover:shadow-[0_2px_4px_rgba(16,38,72,.05),0_30px_60px_-32px_rgba(16,38,72,.45)] hover:border-[#1E5FA8]/40"
              style={{
                width: `clamp(320px, calc(${project.widthDesktop}px * 0.95), ${project.widthDesktop}px)`,
              }}
            >
              {/* Card Visual with pale blue gradient and SVG */}
              <div className={`relative h-64 w-full bg-gradient-to-br ${project.accentGradient} p-6 flex flex-col justify-between border-b border-[rgba(16,38,72,0.08)]`}>
                <div className="self-start px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[rgba(16,38,72,0.10)] shadow-sm">
                  <span className="font-mono text-[11px] font-600 text-[#1E6FB8] tracking-wider uppercase">
                    {project.category}
                  </span>
                </div>

                {/* SVG Visual matching screenshot */}
                <div className="w-full flex items-center justify-center my-auto py-2" aria-hidden="true">
                  {project.svgType === 'neural' && (
                    <svg width="220" height="95" viewBox="0 0 220 95" fill="none">
                      <line x1="20" y1="55" x2="60" y2="25" stroke="#1E5FA8" strokeWidth="1.5" />
                      <line x1="60" y1="25" x2="110" y2="65" stroke="#2B8ED2" strokeWidth="1.5" />
                      <line x1="110" y1="65" x2="160" y2="35" stroke="#1E5FA8" strokeWidth="1.5" />
                      <line x1="160" y1="35" x2="200" y2="70" stroke="#29ABE2" strokeWidth="1.5" />
                      <circle cx="20" cy="55" r="4" fill="#123F73" />
                      <circle cx="60" cy="25" r="5" fill="#1E5FA8" />
                      <circle cx="110" cy="65" r="4.5" fill="#2B8ED2" />
                      <circle cx="160" cy="35" r="5" fill="#1E6FB8" />
                      <circle cx="200" cy="70" r="4" fill="#29ABE2" />
                      {/* Metric Tag overlay */}
                      <rect x="130" y="55" width="70" height="26" rx="6" fill="#FFFFFF" stroke="rgba(30,95,168,0.2)" />
                      <text x="165" y="72" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600" fill="#1E6FB8">
                        +4.8× Run
                      </text>
                    </svg>
                  )}
                  {project.svgType === 'dashboard' && (
                    <svg width="210" height="90" viewBox="0 0 210 90" fill="none">
                      <rect x="15" y="10" width="180" height="70" rx="8" fill="#FFFFFF" stroke="rgba(16,38,72,0.16)" strokeWidth="1.5" />
                      <line x1="30" y1="28" x2="100" y2="28" stroke="#1E5FA8" strokeWidth="3" strokeLinecap="round" />
                      <line x1="30" y1="44" x2="150" y2="44" stroke="rgba(16,38,72,0.15)" strokeWidth="2" strokeLinecap="round" />
                      <line x1="30" y1="58" x2="120" y2="58" stroke="rgba(16,38,72,0.10)" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="170" cy="28" r="8" fill="#29ABE2" fillOpacity="0.25" />
                      <circle cx="170" cy="28" r="4" fill="#1E5FA8" />
                    </svg>
                  )}
                  {project.svgType === 'mobile' && (
                    <svg width="150" height="95" viewBox="0 0 150 95" fill="none">
                      <rect x="45" y="5" width="60" height="85" rx="10" fill="#FFFFFF" stroke="rgba(16,38,72,0.22)" strokeWidth="2" />
                      <line x1="62" y1="12" x2="88" y2="12" stroke="rgba(16,38,72,0.2)" strokeWidth="2" strokeLinecap="round" />
                      <rect x="52" y="22" width="46" height="28" rx="4" fill="#EAF2FB" />
                      <line x1="56" y1="60" x2="94" y2="60" stroke="#1E5FA8" strokeWidth="2" strokeLinecap="round" />
                      <line x1="56" y1="68" x2="80" y2="68" stroke="rgba(16,38,72,0.18)" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                  {project.svgType === 'brand' && (
                    <svg width="180" height="90" viewBox="0 0 180 90" fill="none">
                      <circle cx="55" cy="45" r="28" fill="#1E5FA8" fillOpacity="0.14" stroke="#1E5FA8" strokeWidth="1.5" />
                      <circle cx="95" cy="45" r="28" fill="#2B8ED2" fillOpacity="0.14" stroke="#2B8ED2" strokeWidth="1.5" />
                      <circle cx="135" cy="45" r="28" fill="#29ABE2" fillOpacity="0.14" stroke="#29ABE2" strokeWidth="1.5" />
                    </svg>
                  )}
                  {project.svgType === 'chart' && (
                    <svg width="200" height="90" viewBox="0 0 200 90" fill="none">
                      <polyline points="20,72 65,58 110,62 155,28 185,18" stroke="#1E5FA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="185" cy="18" r="4.5" fill="#29ABE2" />
                      <line x1="20" y1="80" x2="185" y2="80" stroke="rgba(16,38,72,0.12)" strokeWidth="1" />
                    </svg>
                  )}
                </div>

                <div className="font-mono text-[11.5px] text-[#5A6B80]">
                  {project.clientYear}
                </div>
              </div>

              {/* Card Bottom: Title, Metric, Case Study Link */}
              <div className="p-7 flex flex-col justify-between flex-1 gap-6">
                <h3 className="text-card-title text-[#0A1424] font-600">
                  {project.title}
                </h3>

                <div className="pt-4 border-t border-[rgba(16,38,72,0.08)] flex items-end justify-between">
                  <div>
                    <div className="font-display text-[26px] font-700 text-[#1E6FB8] tracking-tight">
                      {project.result}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A6B80]">
                      {project.resultLabel}
                    </div>
                  </div>

                  <Link
                    href={`/work`}
                    className="font-body text-[13.5px] font-500 text-[#1E6FB8] hover:text-[#123F73] transition-colors flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#1E5FA8]"
                  >
                    <span>Case study</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar Indicator */}
      <div className="site-container mt-8">
        <div className="w-full h-1 bg-[rgba(16,38,72,0.10)] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#1E5FA8] to-[#29ABE2] transition-all duration-150 ease-out"
            style={{ width: `${Math.max(18, scrollProgress)}%` }}
            role="progressbar"
            aria-valuenow={Math.round(scrollProgress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Selected work horizontal scroll progress"
          />
        </div>
      </div>
    </section>
  );
}
