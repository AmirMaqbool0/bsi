'use client';

import React from 'react';

export function ProductRegistrationScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 20%, rgba(56, 189, 248, 0.12), transparent 60%),
          radial-gradient(circle at 80% 80%, rgba(30, 95, 168, 0.15), transparent 50%)
        `,
      }}
      aria-label="Animated Product Registration Document"
    >
      {/* Background Dot Grid Matrix */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />

      {/* Central Floating Document */}
      <div className="relative z-10 w-full max-w-[340px] rounded-[14px] bg-[#0F1D30]/90 backdrop-blur-md border border-sky-500/25 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.35)] overflow-hidden transition-all duration-300 group-hover:border-sky-400/50">
        
        {/* Laser Scanning Line */}
        <div className="doc-scanner-bar" aria-hidden="true" />

        {/* Document Header */}
        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10 font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-slate-300 font-600 tracking-wider">MoIAT &bull; MONTAJI REG</span>
          </div>
          <span className="text-sky-400 font-mono">REG-2026-AE</span>
        </div>

        {/* Document Progressive Fields */}
        <div className="space-y-2.5">
          {/* Field 1: Product Classification */}
          <div className="flex items-center justify-between gap-3 text-[10.5px]">
            <span className="font-mono text-slate-400">Classification</span>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-24 rounded bg-sky-500/30 overflow-hidden relative">
                <span className="doc-field-fill field-1" />
              </span>
              <span className="text-slate-200 font-mono text-[10px]">Cosmetics/CPG</span>
            </div>
          </div>

          {/* Field 2: Lab Test & Microbe Audit */}
          <div className="flex items-center justify-between gap-3 text-[10.5px]">
            <span className="font-mono text-slate-400">Lab Analysis</span>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-20 rounded bg-sky-500/30 overflow-hidden relative">
                <span className="doc-field-fill field-2" />
              </span>
              <span className="text-slate-200 font-mono text-[10px]">ISO 17025 Passed</span>
            </div>
          </div>

          {/* Field 3: HS Code & Artwork */}
          <div className="flex items-center justify-between gap-3 text-[10.5px]">
            <span className="font-mono text-slate-400">Label Conformity</span>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-16 rounded bg-sky-500/30 overflow-hidden relative">
                <span className="doc-field-fill field-3" />
              </span>
              <span className="text-slate-200 font-mono text-[10px]">GSO 2055-1</span>
            </div>
          </div>
        </div>

        {/* Verification Checkmark with Soft Glow */}
        <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/50 shadow-[0_0_10px_rgba(16,185,129,0.35)] doc-check-pulse">
              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="font-mono text-[10.5px] text-emerald-400 font-600 tracking-wide">
              Verified &bull; Certificate Ready
            </span>
          </div>

          <span className="font-mono text-[9px] text-slate-400 bg-white/5 px-2 py-0.5 rounded">
            Dubai Gov Validated
          </span>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Continuous laser scanning beam */
        .doc-scanner-bar {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #38bdf8 30%, #ffffff 50%, #38bdf8 70%, transparent 100%);
          box-shadow: 0 0 12px #38bdf8, 0 0 4px #ffffff;
          opacity: 0.85;
          animation: scan-vertical 3.8s ease-in-out infinite;
          z-index: 20;
          pointer-events: none;
        }

        @keyframes scan-vertical {
          0%, 100% {
            top: 2%;
            opacity: 0.3;
          }
          50% {
            top: 96%;
            opacity: 0.95;
          }
        }

        /* Progressive field fill animation */
        .doc-field-fill {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          background: #38bdf8;
          border-radius: 2px;
          animation: fill-line 3.8s ease-in-out infinite;
        }
        .field-1 { width: 100%; animation-delay: 0.4s; }
        .field-2 { width: 100%; animation-delay: 1.1s; }
        .field-3 { width: 100%; animation-delay: 1.8s; }

        @keyframes fill-line {
          0%, 20% { width: 0%; opacity: 0.4; }
          40%, 80% { width: 100%; opacity: 1; }
          100% { width: 100%; opacity: 0.8; }
        }

        /* Soft pulsing verification badge */
        .doc-check-pulse {
          animation: check-glow 2.5s ease-in-out infinite;
        }
        @keyframes check-glow {
          0%, 100% {
            box-shadow: 0 0 6px rgba(16, 185, 129, 0.3);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.7);
            transform: scale(1.06);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .doc-scanner-bar,
          .doc-field-fill,
          .doc-check-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
