'use client';

import React from 'react';
import { STATS } from '@/data/stats';
import { CountUpNumber } from '@/components/motion/CountUpNumber';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function StatsDiagonal() {
  return (
    <section
      id="proof"
      className="relative py-28 sm:py-36 bg-gradient-to-b from-[#F6F9FD] via-white to-[#F2F6FB] border-b border-[rgba(16,38,72,0.08)] overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(75% 65% at 50% 20%, rgba(163,201,242,.38), transparent 60%),
          radial-gradient(50% 50% at 90% 90%, rgba(178,214,245,.30), transparent 50%)
        `,
      }}
      aria-label="Verified Performance Metrics"
    >
      {/* Faint Dotted Diagonal Guide Line Across the Band (Matching Screenshot) */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block overflow-hidden select-none z-0"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 400"
          fill="none"
        >
          <line
            x1="120"
            y1="120"
            x2="1080"
            y2="280"
            stroke="rgba(30,95,168,0.22)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
        </svg>
      </div>

      <div className="site-container relative z-10">
        {/* 4-Column Descending Diagonal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-8 lg:gap-8 items-start">
          {STATS.map((stat, idx) => {
            const mobileOffset = idx % 2 === 1 ? 'sm:mt-8' : '';

            return (
              <ScrollReveal
                key={stat.label}
                delay={0.08}
                staggerIndex={idx}
                className={`flex flex-col pt-6 border-t-2 border-[#1E5FA8]/20 ${stat.offsetDesktop} ${mobileOffset}`}
              >
                {/* Space Grotesk 600 gradient-filled number */}
                <div className="font-display font-600 text-[clamp(48px,5.4vw,80px)] tracking-[-0.04em] leading-[1.02] text-gradient-brand">
                  <CountUpNumber
                    value={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix || ''}
                    duration={1.5}
                  />
                </div>

                {/* Mono Label */}
                <div className="mt-4 font-mono text-[13px] font-600 uppercase tracking-[0.08em] text-[#0A1424]">
                  {stat.label}
                </div>

                {/* Description */}
                <p className="mt-1.5 font-body text-[14.5px] text-[#4A5A6E] leading-snug">
                  {stat.description}
                </p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
