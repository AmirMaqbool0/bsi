'use client';

import React from 'react';

export function CustomsRouteScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.15), transparent 60%),
          radial-gradient(circle at 20% 70%, rgba(16, 185, 129, 0.12), transparent 50%)
        `,
      }}
      aria-label="Animated Cargo Route and Customs Code Clearance"
    >
      {/* Grid Coordinates Texture */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      {/* SVG Canvas for Cargo Route & Motion */}
      <div className="relative z-10 w-full max-w-[340px] h-[160px] flex flex-col justify-between">
        
        {/* Top Location Markers */}
        <div className="flex items-center justify-between font-mono text-[10.5px]">
          {/* Origin Marker */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#0F1D30]/90 border border-sky-400/30 text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
            </span>
            <span>Origin Factory</span>
          </div>

          {/* Customs Clearance Stamp */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-600">Mirsal II Validated</span>
          </div>
        </div>

        {/* Curved Route Visual Track */}
        <div className="relative w-full h-[70px] my-auto">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 300 70" preserveAspectRatio="none">
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Base Dashed Route */}
            <path
              d="M 20,55 Q 150,-10 280,35"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              className="cargo-path-dash"
            />

            {/* Moving Cargo Container Icon */}
            <g className="cargo-moving-box">
              {/* Glow Behind Box */}
              <circle cx="0" cy="0" r="10" fill="#38BDF8" opacity="0.35" className="animate-pulse" />
              {/* Container Box SVG */}
              <rect x="-8" y="-7" width="16" height="14" rx="3" fill="#0C1A2E" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#38BDF8" strokeWidth="1" />
              <line x1="0" y1="-7" x2="0" y2="7" stroke="#38BDF8" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Bottom Destination Info */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="text-sky-400">HS Code:</span>
            <span>3304.99 &bull; Consignment In-Transit</span>
          </div>

          <div className="flex items-center gap-1 text-emerald-400 font-semibold">
            <span>Dubai Port / Jebel Ali</span>
            <span>&rarr;</span>
          </div>
        </div>

      </div>

      {/* Embedded CSS Animations for Cargo Motion along Path */}
      <style jsx>{`
        /* Animate cargo along curve using offset-path */
        .cargo-moving-box {
          offset-path: path('M 20,55 Q 150,-10 280,35');
          animation: cargo-travel 4.5s ease-in-out infinite;
        }

        @keyframes cargo-travel {
          0% {
            offset-distance: 0%;
            opacity: 0.2;
            transform: scale(0.85);
          }
          15% {
            opacity: 1;
            transform: scale(1);
          }
          85% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            offset-distance: 100%;
            opacity: 0.2;
            transform: scale(0.85);
          }
        }

        /* Subtle marching dashes on route */
        .cargo-path-dash {
          animation: dash-march 25s linear infinite;
        }
        @keyframes dash-march {
          to {
            stroke-dashoffset: -100;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cargo-moving-box,
          .cargo-path-dash {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
