'use client';

import React from 'react';

export function SeoVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-xl bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 75% 25%, rgba(167, 243, 208, 0.45), transparent 60%),
          radial-gradient(circle at 25% 85%, rgba(163, 201, 242, 0.40), transparent 50%)
        `,
      }}
      aria-label="Animated SEO Search Growth and Keyword Ranking Visual"
    >
      {/* Background Matrix Grid */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(16, 38, 72, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 38, 72, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 w-full max-w-[500px] h-[180px] flex flex-col justify-between">
        
        {/* Animated Search Bar with Moving Scan Line */}
        <div className="relative w-full rounded-xl bg-white border border-[rgba(16,38,72,0.12)] p-2.5 shadow-[0_2px_8px_rgba(16,38,72,0.04)] overflow-hidden flex items-center justify-between">
          
          {/* Laser Scanner Bar across search */}
          <div className="search-scan-bar" aria-hidden="true" />

          {/* Search Content */}
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#4A5A6E]">
            <svg className="w-4 h-4 text-[#1E6FB8] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="text-[#0A1424] font-medium">high value search intent</span>
            <span className="inline-block w-1.5 h-3 bg-[#1E6FB8] animate-pulse" />
          </div>

          <div className="flex items-center gap-1 font-mono text-[9.5px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-[6px] border border-emerald-200 font-semibold whitespace-nowrap">
            <span>Index 100%</span>
          </div>
        </div>

        {/* Upward Ranking Trajectory Canvas */}
        <div className="relative w-full h-[110px] my-auto">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 340 110">
            <defs>
              <linearGradient id="seoGrowthGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#1E5FA8" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#1E6FB8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Ascending Ranking Curve */}
            <path
              d="M 20,95 C 90,88 140,70 210,40 C 250,22 280,15 320,12"
              fill="none"
              stroke="url(#seoGrowthGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Pulsing Guide Track Dots */}
            <circle cx="20" cy="95" r="3.5" fill="#1E5FA8" opacity="0.6" />
            <circle cx="115" cy="80" r="3.5" fill="#1E5FA8" opacity="0.8" />
            <circle cx="210" cy="40" r="4" fill="#10B981" />
            <circle cx="320" cy="12" r="6" fill="#10B981" className="animate-ping" opacity="0.4" />
            <circle cx="320" cy="12" r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Animated Moving Data Point Riding Upward */}
            <g className="seo-moving-indicator">
              <circle cx="0" cy="0" r="8" fill="#10B981" opacity="0.25" className="animate-pulse" />
              <circle cx="0" cy="0" r="4" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
          </svg>

          {/* Floating Keyword Ranking Pills moving upward */}
          <div className="absolute left-6 bottom-1 px-2 py-0.5 rounded-[6px] bg-white border border-[rgba(16,38,72,0.10)] font-mono text-[9px] text-[#4A5A6E] flex items-center gap-1 shadow-2xs whitespace-nowrap">
            <span>Query Crawled</span>
          </div>

          <div className="absolute right-6 top-1 px-2.5 py-0.5 rounded-[6px] bg-emerald-50 border border-emerald-300 font-mono text-[9.5px] text-emerald-700 font-semibold flex items-center gap-1 shadow-2xs whitespace-nowrap">
            <span>&uarr; Top Visibility</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Scanner line moving horizontally across search bar */
        .search-scan-bar {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 30px;
          background: linear-gradient(90deg, transparent 0%, rgba(30, 95, 168, 0.25) 50%, transparent 100%);
          filter: blur(2px);
          animation: scan-horizontal 3.5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes scan-horizontal {
          0% { left: -10%; opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.8; }
          100% { left: 110%; opacity: 0; }
        }

        /* Particle traveling along growth curve */
        .seo-moving-indicator {
          offset-path: path('M 20,95 C 90,88 140,70 210,40 C 250,22 280,15 320,12');
          animation: travel-growth 4s ease-in-out infinite;
        }
        @keyframes travel-growth {
          0% {
            offset-distance: 0%;
            opacity: 0.2;
          }
          20% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            offset-distance: 100%;
            opacity: 0.2;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .search-scan-bar,
          .seo-moving-indicator {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
