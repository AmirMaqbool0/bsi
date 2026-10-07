'use client';

import React from 'react';

export function BarcodeScanScene() {
  // GS1 UAE 1D barcode bar pattern definitions (width & gap)
  const barPattern = [
    2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 2, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 2, 1, 4, 1, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2, 4
  ];

  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.08), transparent 65%),
          radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.12), transparent 50%)
        `,
      }}
      aria-label="Animated GS1 UAE Barcode Generation and Scanner"
    >
      {/* Viewfinder Crosshair Corners */}
      <div className="absolute inset-5 pointer-events-none opacity-60">
        <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-sky-400" />
        <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-sky-400" />
        <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-sky-400" />
        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-sky-400" />
      </div>

      {/* Central Barcode Box */}
      <div className="relative z-10 w-full max-w-[320px] p-4 rounded-xl bg-[#0F1D30]/90 backdrop-blur-md border border-white/10 shadow-lg flex flex-col items-center">
        
        {/* Red Laser Scanner Bar */}
        <div className="barcode-laser-beam" aria-hidden="true" />

        {/* Header Tag */}
        <div className="w-full flex items-center justify-between pb-2 mb-2.5 border-b border-white/10 font-mono text-[10px]">
          <span className="text-slate-300 font-600">GS1 UAE ALLOCATION</span>
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            GTIN-13 Ready
          </span>
        </div>

        {/* Vector SVG Barcode */}
        <div className="relative w-full h-[64px] flex items-center justify-center overflow-hidden bg-white/95 rounded-md px-3 py-1.5 barcode-glow-container">
          <svg className="w-full h-full" viewBox="0 0 240 50" preserveAspectRatio="none">
            {barPattern.reduce<{ x: number; bars: React.ReactNode[] }>(
              (acc, width, i) => {
                const isBar = i % 2 === 0;
                if (isBar) {
                  acc.bars.push(
                    <rect
                      key={i}
                      x={acc.x}
                      y="0"
                      width={width * 2.2}
                      height="50"
                      fill="#0A1424"
                    />
                  );
                }
                acc.x += width * 2.8;
                return acc;
              },
              { x: 4, bars: [] }
            ).bars}
          </svg>
        </div>

        {/* GTIN Number (629 UAE Prefix) */}
        <p className="mt-2 font-mono text-[11.5px] font-bold tracking-[0.25em] text-slate-200">
          6 291100 892147
        </p>

        {/* Verified Scan Toast Pill */}
        <div className="mt-2 w-full flex items-center justify-between font-mono text-[9.5px] text-slate-400 border-t border-white/10 pt-1.5">
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <span>✓ Verified GS1 Prefix</span>
          </span>
          <span>Point of Sale Compliant</span>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Vertical sweeping laser beam with red & cyan scan glow */
        .barcode-laser-beam {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #ef4444 25%, #ffffff 50%, #ef4444 75%, transparent 100%);
          box-shadow: 0 0 14px #ef4444, 0 0 4px #ffffff;
          animation: barcode-scan-cycle 3.2s ease-in-out infinite;
          z-index: 25;
          pointer-events: none;
        }

        @keyframes barcode-scan-cycle {
          0%, 100% {
            top: 15%;
            opacity: 0.2;
          }
          50% {
            top: 85%;
            opacity: 0.95;
          }
        }

        /* Subtle scan flash on barcode container */
        .barcode-glow-container {
          animation: scan-flash 3.2s ease-in-out infinite;
        }
        @keyframes scan-flash {
          0%, 45%, 55%, 100% {
            box-shadow: 0 0 0px transparent;
          }
          50% {
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.45);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .barcode-laser-beam,
          .barcode-glow-container {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
