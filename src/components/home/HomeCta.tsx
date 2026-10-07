import React from 'react';
import { Button } from '@/components/common/Button';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function HomeCta() {
  return (
    <section
      className="relative overflow-hidden bg-white border-b border-[rgba(16,38,72,0.08)] py-28 sm:py-36"
      style={{
        backgroundImage: `
          radial-gradient(88% 74% at 50% -10%, rgba(163,201,242,.55), transparent 60%)
        `,
      }}
      aria-label="Call to Action"
    >
      {/* Inverted Perspective Grid Descending from the Top */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-64 overflow-hidden select-none opacity-40 z-0"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
        }}
      >
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1000 300"
        >
          <defs>
            <linearGradient id="cta-grid-lines" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E5FA8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1E5FA8" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          {/* Horizontal perspective lines */}
          <line x1="0" y1="20" x2="1000" y2="20" stroke="url(#cta-grid-lines)" strokeWidth="1" />
          <line x1="0" y1="50" x2="1000" y2="50" stroke="url(#cta-grid-lines)" strokeWidth="1" />
          <line x1="0" y1="90" x2="1000" y2="90" stroke="url(#cta-grid-lines)" strokeWidth="1" />
          <line x1="0" y1="140" x2="1000" y2="140" stroke="url(#cta-grid-lines)" strokeWidth="1" />
          <line x1="0" y1="200" x2="1000" y2="200" stroke="url(#cta-grid-lines)" strokeWidth="1" />
          {/* Vanishing angled rays */}
          {[-400, -200, 0, 200, 400, 600, 800, 1000, 1200, 1400].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="0"
              x2={500 + (x - 500) * 0.2}
              y2="300"
              stroke="url(#cta-grid-lines)"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* Pale Blue Mesh Rising from the Bottom Edge */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-80 select-none z-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 100%, rgba(178,214,245,0.75), transparent 70%),
            radial-gradient(circle 400px at 20% 100%, rgba(163,201,242,0.60), transparent 60%),
            radial-gradient(circle 400px at 80% 100%, rgba(200,226,250,0.60), transparent 60%)
          `,
        }}
      />

      <div className="site-container relative z-10 text-center flex flex-col items-center">
        <ScrollReveal className="max-w-4xl">
          <p className="font-mono text-[12px] font-600 uppercase tracking-[0.16em] text-[#1E6FB8] mb-4">
            Start Your Engagement
          </p>

          {/* Centred h2 at clamp(34px, 6vw, 84px) */}
          <h2 className="font-display font-500 text-[clamp(34px,5.8vw,84px)] tracking-[-0.04em] leading-[1.04] text-[#0A1424] text-balance">
            Let’s build something that lasts.
          </h2>

          <p className="mt-6 text-body-lg text-[#4A5A6E] max-w-[58ch] mx-auto">
            From greenfield architecture to full team augmentation, we deploy senior engineers and designers ready to ship from week one.
          </p>

          {/* Primary Button */}
          <div className="mt-10 flex items-center justify-center">
            <Button href="/contact" variant="primary" size="lg" className="px-8">
              Start a project
            </Button>
          </div>

          {/* Mono note verbatim from screenshot */}
          <p className="mt-6 font-mono text-[12px] text-[#5A6B80] tracking-wide">
            Technical briefing back within 24 hours · no pitch deck
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
