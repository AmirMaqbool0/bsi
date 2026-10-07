'use client';

import React from 'react';

export function MarketingVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-xl bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(163, 201, 242, 0.40), transparent 60%),
          radial-gradient(circle at 80% 20%, rgba(254, 205, 211, 0.35), transparent 50%)
        `,
      }}
      aria-label="Animated Campaign Marketing and Omni-Channel Outreach Visual"
    >
      {/* Background Dots Grid */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(16, 38, 72, 0.12) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
      />

      {/* Campaign Central Engine with Radiating Outreach */}
      <div className="relative z-10 w-full max-w-[500px] h-[180px] flex items-center justify-center">
        
        {/* Radiating Transmission Rings from Center */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-28 h-28 rounded-full border border-[#1E5FA8]/25 campaign-ring-pulse-1" />
          <div className="absolute w-44 h-44 rounded-full border border-[#1E5FA8]/15 campaign-ring-pulse-2" />
        </div>

        {/* Central Campaign Source Node */}
        <div className="relative z-20 w-14 h-14 rounded-xl bg-gradient-to-br from-[#1E5FA8] to-[#123F73] border border-[#1E5FA8]/40 shadow-[0_8px_25px_rgba(30,95,168,0.30)] flex flex-col items-center justify-center text-white">
          <svg className="w-5 h-5 text-sky-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
          <span className="font-mono text-[8px] text-sky-100 mt-0.5 font-bold">Campaign</span>
        </div>

        {/* Outward Satellite 1: Message Bubble (Top Left) */}
        <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-white/95 border border-[rgba(16,38,72,0.12)] shadow-sm font-mono text-[9.5px] text-[#0A1424] whitespace-nowrap satellite-float-1">
          <span className="text-[#1E6FB8]">💬</span>
          <span className="font-semibold">Story &bull; Creative</span>
        </div>

        {/* Outward Satellite 2: Engagement Signal / Heart (Top Right) */}
        <div className="absolute top-2 right-2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-rose-50 border border-rose-200 shadow-sm font-mono text-[9.5px] text-rose-700 font-semibold whitespace-nowrap satellite-float-2">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          <span>+24.5% Lift</span>
        </div>

        {/* Outward Satellite 3: Audience Network Nodes (Bottom Left) */}
        <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-white/95 border border-[rgba(16,38,72,0.12)] shadow-sm font-mono text-[9.5px] text-[#0A1424] whitespace-nowrap satellite-float-3">
          <div className="flex -space-x-1">
            <span className="w-3.5 h-3.5 rounded-full bg-[#1E6FB8] border border-white" />
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border border-white" />
          </div>
          <span className="font-semibold">Audience Cohort</span>
        </div>

        {/* Outward Satellite 4: Conversion Signal (Bottom Right) */}
        <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-amber-50 border border-amber-200 shadow-sm font-mono text-[9.5px] text-amber-800 font-semibold whitespace-nowrap satellite-float-4">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span>Attribution Sync</span>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Radiating pulse waves from campaign source */
        .campaign-ring-pulse-1 {
          animation: ring-pulse 3.6s ease-out infinite;
        }
        .campaign-ring-pulse-2 {
          animation: ring-pulse 3.6s ease-out infinite 1.2s;
        }

        @keyframes ring-pulse {
          0% {
            transform: scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.35);
            opacity: 0;
          }
        }

        /* Subtle gentle floating of satellite cards */
        .satellite-float-1 { animation: sat-float 4s ease-in-out infinite; }
        .satellite-float-2 { animation: sat-float 4s ease-in-out infinite 0.5s; }
        .satellite-float-3 { animation: sat-float 4s ease-in-out infinite 1s; }
        .satellite-float-4 { animation: sat-float 4s ease-in-out infinite 1.5s; }

        @keyframes sat-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .campaign-ring-pulse-1,
          .campaign-ring-pulse-2,
          .satellite-float-1,
          .satellite-float-2,
          .satellite-float-3,
          .satellite-float-4 {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
