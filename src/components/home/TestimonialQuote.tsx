import React from 'react';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function TestimonialQuote() {
  return (
    <section
      className="relative py-32 sm:py-44 bg-white overflow-hidden border-b border-[rgba(16,38,72,0.08)]"
      style={{
        backgroundImage: `
          radial-gradient(75% 65% at 50% -10%, rgba(163,201,242,.45), transparent 60%),
          radial-gradient(60% 50% at 90% 110%, rgba(178,214,245,.35), transparent 55%)
        `,
      }}
      aria-label="Client Testimonial"
    >
      {/* 400px Gradient Quotation Mark Behind at 14% Opacity Cropped by Left Edge */}
      <div
        className="pointer-events-none absolute -left-12 top-1/2 -translate-y-1/2 select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          width="400"
          height="400"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-[0.14]"
        >
          <defs>
            <linearGradient id="quote-grad-screen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#123F73" />
              <stop offset="50%" stopColor="#1E5FA8" />
              <stop offset="100%" stopColor="#29ABE2" />
            </linearGradient>
          </defs>
          <path
            d="M30 110C30 75 52 45 90 35L100 52C75 60 62 76 60 92H95V165H30V110ZM125 110C125 75 147 45 185 35L195 52C170 60 157 76 155 92H190V165H125V110Z"
            fill="url(#quote-grad-screen)"
          />
        </svg>
      </div>

      <div className="site-container relative z-10">
        <ScrollReveal className="max-w-4xl mx-auto">

          {/* Quote verbatim from screenshot */}
          <blockquote className="font-display font-500 text-[clamp(24px,3.8vw,46px)] tracking-[-0.035em] leading-[1.18] text-[#0A1424] max-w-[22ch]">
            “They shipped in fourteen weeks what two previous vendors could not scope in a year — and they were still answering pages at 2am six months later.”
          </blockquote>

          {/* Attribution right-aligned with circular avatar */}
          <div className="mt-14 flex items-center justify-end gap-4">
            <cite className="not-italic text-right">
              <span className="font-display text-[17px] font-600 text-[#0A1424] block">
                Marcus Vance
              </span>
              <span className="font-mono text-[12px] text-[#5A6B80] tracking-wide block mt-0.5">
                Chief Technology Officer · Vanguard Systems
              </span>
            </cite>

            {/* Circular Avatar / Badge matching screenshot */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#123F73] to-[#29ABE2] flex items-center justify-center text-white font-display font-600 text-[15px] shadow-sm shrink-0">
              MV
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
