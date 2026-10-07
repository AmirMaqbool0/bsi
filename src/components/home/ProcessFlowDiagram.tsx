'use client';

import React from 'react';

export function ProcessFlowDiagram() {
  return (
    <div className="w-full max-w-[1080px] mx-auto mt-8 sm:mt-12 mb-2 sm:mb-4 px-2 sm:px-4">
      {/* Desktop & Tablet SVG Flow Diagram (>= 640px) */}
      <div className="hidden sm:block relative w-full overflow-visible">
        <svg
          viewBox="0 0 1080 168"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible select-none"
          aria-label="Delivery Flow: Discovery & audit, Scope, Design & architecture, Build & instrument, Ship, Launch & scale"
        >
          <defs>
            <filter id="wire-pulse-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* DOTTED CONNECTING CURVES (CRAWLING) */}
          {/* Wire 1: From Box 1 (215, 35) curving down to Box 2 (310, 113) */}
          <path
            d="M 215 35 C 265 35 260 113 310 113"
            stroke="rgba(16,38,72,0.18)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-wire-crawl"
          />

          {/* Wire 2: Clean 40px gap between middle capsules (525, 113) to (565, 113) */}
          <path
            d="M 525 113 H 565"
            stroke="rgba(16,38,72,0.18)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-wire-crawl"
          />

          {/* Wire 3: From Box 3 (770, 113) curving up to Box 4 (865, 35) */}
          <path
            d="M 770 113 C 820 113 815 35 865 35"
            stroke="rgba(16,38,72,0.18)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-wire-crawl"
          />

          {/* ANIMATED PULSES RUNNING ALONG THE PATHS */}
          <path
            d="M 215 35 C 265 35 260 113 310 113"
            stroke="#29ABE2"
            strokeWidth="2.5"
            strokeDasharray="25 180"
            filter="url(#wire-pulse-glow)"
            className="animate-pulse-1"
          />
          <path
            d="M 525 113 H 565"
            stroke="#5FC6EE"
            strokeWidth="2.5"
            strokeDasharray="15 70"
            filter="url(#wire-pulse-glow)"
            className="animate-pulse-2"
          />
          <path
            d="M 770 113 C 820 113 815 35 865 35"
            stroke="#29ABE2"
            strokeWidth="2.5"
            strokeDasharray="25 180"
            filter="url(#wire-pulse-glow)"
            className="animate-pulse-3"
          />

          {/* 1. DISCOVERY & AUDIT CAPSULE (Top Left: y=14, height=42) */}
          <g>
            <rect
              x="20"
              y="14"
              width="195"
              height="42"
              rx="21"
              fill="#FFFFFF"
              stroke="rgba(16,38,72,0.14)"
              strokeWidth="1.5"
              filter="drop-shadow(0 2px 5px rgba(16,38,72,0.06))"
            />
            <circle cx="42" cy="35" r="9" fill="#EBF3FB" />
            <circle cx="42" cy="35" r="4" fill="#1E5FA8" />
            <text x="62" y="39" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill="#0A1424">
              Discovery & audit
            </text>
          </g>

          {/* CONNECTOR CHIP 1: [Scope] */}
          <g>
            <rect
              x="240"
              y="62"
              width="54"
              height="22"
              rx="11"
              fill="#F2F5F9"
              stroke="rgba(30,95,168,0.22)"
              strokeWidth="1"
            />
            <text x="267" y="77" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600" fill="#1E6FB8">
              [Scope]
            </text>
          </g>

          {/* 2. DESIGN & ARCHITECTURE CAPSULE (Center-Left: y=92, height=42, width=215) */}
          <g>
            <rect
              x="310"
              y="92"
              width="215"
              height="42"
              rx="21"
              fill="#FFFFFF"
              stroke="rgba(16,38,72,0.14)"
              strokeWidth="1.5"
              filter="drop-shadow(0 2px 5px rgba(16,38,72,0.06))"
            />
            <circle cx="332" cy="113" r="9" fill="#EBF3FB" />
            <circle cx="332" cy="113" r="4" fill="#2A78BE" />
            <text x="350" y="117" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill="#0A1424">
              Design & architecture
            </text>
          </g>

          {/* 3. BUILD & INSTRUMENT CAPSULE (Center-Right: y=92, height=42, width=205) */}
          <g>
            <rect
              x="565"
              y="92"
              width="205"
              height="42"
              rx="21"
              fill="#FFFFFF"
              stroke="rgba(16,38,72,0.14)"
              strokeWidth="1.5"
              filter="drop-shadow(0 2px 5px rgba(16,38,72,0.06))"
            />
            <circle cx="587" cy="113" r="9" fill="#EBF3FB" />
            <circle cx="587" cy="113" r="4" fill="#2B8ED2" />
            <text x="605" y="117" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill="#0A1424">
              Build & instrument
            </text>
          </g>

          {/* CONNECTOR CHIP 2: [Ship] */}
          <g>
            <rect
              x="795"
              y="62"
              width="50"
              height="22"
              rx="11"
              fill="#F2F5F9"
              stroke="rgba(30,95,168,0.22)"
              strokeWidth="1"
            />
            <text x="820" y="77" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600" fill="#1E6FB8">
              [Ship]
            </text>
          </g>

          {/* 4. LAUNCH & SCALE CAPSULE (Top Right: y=14, height=42, width=195) */}
          <g>
            <rect
              x="865"
              y="14"
              width="195"
              height="42"
              rx="21"
              fill="#FFFFFF"
              stroke="rgba(16,38,72,0.14)"
              strokeWidth="1.5"
              filter="drop-shadow(0 2px 5px rgba(16,38,72,0.06))"
            />
            <circle cx="887" cy="35" r="9" fill="#EBF3FB" />
            <circle cx="887" cy="35" r="4" fill="#1E6FB8" />
            <text x="906" y="39" fontFamily="var(--font-display)" fontSize="13" fontWeight="600" fill="#0A1424">
              Launch & scale
            </text>
          </g>
        </svg>

        <style jsx>{`
          .animate-wire-crawl {
            animation: wire-crawl 18s linear infinite;
          }
          @keyframes wire-crawl {
            from {
              stroke-dashoffset: 0;
            }
            to {
              stroke-dashoffset: -180;
            }
          }
          .animate-pulse-1 {
            animation: pulse-move 5.4s ease-in-out infinite;
          }
          .animate-pulse-2 {
            animation: pulse-move 5.4s ease-in-out infinite;
            animation-delay: 1.8s;
          }
          .animate-pulse-3 {
            animation: pulse-move 5.4s ease-in-out infinite;
            animation-delay: 3.6s;
          }
          @keyframes pulse-move {
            0% {
              stroke-dashoffset: 240;
              opacity: 0;
            }
            20% {
              opacity: 1;
            }
            80% {
              opacity: 1;
            }
            100% {
              stroke-dashoffset: -240;
              opacity: 0;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-wire-crawl,
            .animate-pulse-1,
            .animate-pulse-2,
            .animate-pulse-3 {
              animation: none !important;
            }
          }
        `}</style>
      </div>

      {/* Mobile Connected Pill Flow (< 640px) */}
      <div className="sm:hidden flex flex-col items-center w-full max-w-[320px] mx-auto">
        {/* Step 1 Pill */}
        <div className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-white border border-[rgba(16,38,72,0.14)] shadow-[0_2px_6px_rgba(16,38,72,0.06)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1E5FA8] ring-4 ring-[#EBF3FB] shrink-0" />
          <span className="font-display text-[13.5px] font-600 text-[#0A1424]">Discovery & audit</span>
        </div>

        {/* Vertical Dotted Connector with [Scope] chip */}
        <div className="flex flex-col items-center py-1">
          <div className="w-[1.5px] h-3.5 border-l border-dashed border-[rgba(16,38,72,0.25)]" />
          <span className="my-1 font-mono text-[10px] font-600 text-[#1E6FB8] bg-[#F2F5F9] border border-[rgba(30,95,168,0.22)] px-2.5 py-0.5 rounded-full shadow-2xs">
            [Scope]
          </span>
          <div className="w-[1.5px] h-3.5 border-l border-dashed border-[rgba(16,38,72,0.25)]" />
        </div>

        {/* Step 2 Pill */}
        <div className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-white border border-[rgba(16,38,72,0.14)] shadow-[0_2px_6px_rgba(16,38,72,0.06)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2A78BE] ring-4 ring-[#EBF3FB] shrink-0" />
          <span className="font-display text-[13.5px] font-600 text-[#0A1424]">Design & architecture</span>
        </div>

        {/* Vertical Dotted Connector */}
        <div className="flex flex-col items-center py-1">
          <div className="w-[1.5px] h-6 border-l border-dashed border-[rgba(16,38,72,0.25)]" />
        </div>

        {/* Step 3 Pill */}
        <div className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-white border border-[rgba(16,38,72,0.14)] shadow-[0_2px_6px_rgba(16,38,72,0.06)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B8ED2] ring-4 ring-[#EBF3FB] shrink-0" />
          <span className="font-display text-[13.5px] font-600 text-[#0A1424]">Build & instrument</span>
        </div>

        {/* Vertical Dotted Connector with [Ship] chip */}
        <div className="flex flex-col items-center py-1">
          <div className="w-[1.5px] h-3.5 border-l border-dashed border-[rgba(16,38,72,0.25)]" />
          <span className="my-1 font-mono text-[10px] font-600 text-[#1E6FB8] bg-[#F2F5F9] border border-[rgba(30,95,168,0.22)] px-2.5 py-0.5 rounded-full shadow-2xs">
            [Ship]
          </span>
          <div className="w-[1.5px] h-3.5 border-l border-dashed border-[rgba(16,38,72,0.25)]" />
        </div>

        {/* Step 4 Pill */}
        <div className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-full bg-white border border-[rgba(16,38,72,0.14)] shadow-[0_2px_6px_rgba(16,38,72,0.06)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1E6FB8] ring-4 ring-[#EBF3FB] shrink-0" />
          <span className="font-display text-[13.5px] font-600 text-[#0A1424]">Launch & scale</span>
        </div>
      </div>
    </div>
  );
}
