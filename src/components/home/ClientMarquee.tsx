'use client';

import React from 'react';
import { CLIENTS } from '@/data/clients';

function ClientLogo({ name }: { name: string }) {
  switch (name) {
    case 'Vanguard Systems':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
    case 'Aether Health':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'OmniLogistics':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'Kroma Studio':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'Nexus Energy':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'Synthetix AI':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <circle cx="9" cy="9" r="1.5" />
          <circle cx="15" cy="9" r="1.5" />
          <path d="M9 15h6" />
        </svg>
      );
    case 'Hyperion Capital':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'Cobalt Retail':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 'Stratum Data':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case 'Velocita Labs':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export function ClientMarquee() {
  // Duplicate for seamless 38s wrap loop
  const marqueeItems = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clients"
      className="relative w-full py-14 sm:py-18 border-y border-[rgba(16,38,72,0.08)] bg-gradient-to-b from-[#F6F9FD] via-white to-[#F6F9FD] overflow-hidden"
      aria-label="Clients & Partners"
    >
      {/* Background Subtle Architectural Grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(16, 38, 72, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 38, 72, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="site-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[rgba(16,38,72,0.12)] shadow-2xs mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1E6FB8] font-semibold whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E6FB8] animate-pulse shrink-0" />
              <span>ENTERPRISE ECOSYSTEM</span>
            </div>
            <h3 className="font-display text-[22px] sm:text-[25px] font-600 tracking-[-0.03em] text-[#0A1424]">
              Trusted by high-growth product teams worldwide.
            </h3>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 font-mono text-[11.5px] text-[#4A5A6E] shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-[2px] bg-emerald-500" />
              <span className="font-bold text-[#0A1424]">12</span>
              <span>Global Markets</span>
            </div>
            <span className="text-slate-300">&bull;</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-[2px] bg-[#1E6FB8]" />
              <span className="font-bold text-[#0A1424]">99.98%</span>
              <span>Uptime SLA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Track with Edge Masks and Interactive Logo Badges */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]">
        <div className="flex w-max items-center gap-4 sm:gap-5 animate-marquee hover:[animation-play-state:paused] py-2">
          {marqueeItems.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="group flex items-center gap-3.5 px-4.5 py-3 rounded-xl bg-white/95 backdrop-blur-md border border-[rgba(16,38,72,0.10)] shadow-[0_2px_8px_-2px_rgba(16,38,72,0.04)] hover:shadow-[0_8px_20px_-4px_rgba(30,95,168,0.14)] hover:border-[#1E5FA8]/40 hover:-translate-y-0.5 transition-all duration-200 shrink-0 select-none cursor-default"
            >
              {/* Monogram / Icon Emblem */}
              <div className="w-8 h-8 rounded-[8px] bg-[#F0F5FA] border border-[rgba(30,95,168,0.10)] flex items-center justify-center text-[#1E5FA8] group-hover:bg-[#1E6FB8] group-hover:text-white transition-colors duration-200 shrink-0">
                <ClientLogo name={client.name} />
              </div>

              {/* Brand Name */}
              <span className="font-display text-[15px] font-600 tracking-[-0.02em] text-[#0A1424] group-hover:text-[#1E6FB8] transition-colors whitespace-nowrap">
                {client.name}
              </span>

              {/* Market Chip (No Ovals) */}
              <span className="font-mono text-[10px] text-[#1E6FB8] font-semibold uppercase tracking-wider bg-[#EBF3FB] border border-[rgba(30,95,168,0.12)] px-2 py-0.5 rounded-[4px] whitespace-nowrap">
                {client.market}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-marquee {
          animation: marquee 38s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
