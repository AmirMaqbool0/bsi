'use client';

import React from 'react';

export function FoodReleaseInspectionScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 30% 20%, rgba(56, 189, 248, 0.12), transparent 55%),
          radial-gradient(circle at 70% 80%, rgba(16, 185, 129, 0.18), transparent 50%)
        `,
      }}
      aria-label="Animated CPIP / ZDLM Food Consignment Inspection and Release Flow"
    >
      {/* Background Matrix Guides */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 w-full max-w-[340px] flex flex-col justify-between h-[175px]">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10 font-mono text-[10.5px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-600">ZDLM &bull; FOOD SAFETY SYSTEM</span>
          </div>
          <span className="text-sky-400 font-mono text-[10px]">CPIP-INSPECT</span>
        </div>

        {/* 3 Step Connected Inspection Flow */}
        <div className="grid grid-cols-3 gap-3 my-auto relative">
          
          {/* Connecting Track Beam */}
          <div className="absolute top-1/2 left-6 right-6 h-[2px] -translate-y-1/2 bg-white/10 pointer-events-none">
            <div className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 w-full inspection-beam-pulse" />
          </div>

          {/* Node 1: Document */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#0F1D30] border border-sky-400/40 flex items-center justify-center shadow-md mb-1.5 transition-transform hover:scale-105">
              <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-mono text-[9px] text-slate-400">1. Dossier</span>
          </div>

          {/* Node 2: Inspection & Sampling */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#0F1D30] border border-amber-400/50 flex items-center justify-center shadow-md mb-1.5 transition-transform hover:scale-105 node-pulse-amber">
              <svg className="w-5 h-5 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <span className="font-mono text-[9px] text-amber-300 font-500">2. Lab Audit</span>
          </div>

          {/* Node 3: Official Municipality Seal */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-11 h-11 rounded-xl bg-[#0F1D30] border border-emerald-400/60 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.35)] mb-1.5 transition-transform hover:scale-105 node-pulse-emerald">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-mono text-[9px] text-emerald-400 font-600">3. Release Seal</span>
          </div>

        </div>

        {/* Dynamic Transition Status Bar: Submitted -> Released */}
        <div className="relative h-7 w-full overflow-hidden">
          {/* Phase 1: Submitted */}
          <div className="status-fade-submitted flex items-center justify-between px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-400/30 text-[10.5px] font-mono">
            <span className="text-slate-300">Consignment: #ZDLM-9912</span>
            <span className="text-sky-300 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
              Submitted for Inspection
            </span>
          </div>

          {/* Phase 2: Released */}
          <div className="status-fade-released absolute inset-0 flex items-center justify-between px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/50 text-[10.5px] font-mono shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <span className="text-slate-300">Dubai Food Safety Dept</span>
            <span className="text-emerald-300 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Released for UAE Trade ✓
            </span>
          </div>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        .inspection-beam-pulse {
          animation: flow-beam 3.5s ease-in-out infinite;
        }
        @keyframes flow-beam {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 6px #38bdf8);
          }
        }

        .status-fade-submitted {
          animation: cycle-submitted 6s ease-in-out infinite;
        }
        .status-fade-released {
          animation: cycle-released 6s ease-in-out infinite;
        }

        @keyframes cycle-submitted {
          0%, 45% {
            opacity: 1;
            transform: translateY(0);
            visibility: visible;
          }
          50%, 95% {
            opacity: 0;
            transform: translateY(-8px);
            visibility: hidden;
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            visibility: visible;
          }
        }

        @keyframes cycle-released {
          0%, 45% {
            opacity: 0;
            transform: translateY(8px);
            visibility: hidden;
          }
          50%, 95% {
            opacity: 1;
            transform: translateY(0);
            visibility: visible;
          }
          100% {
            opacity: 0;
            transform: translateY(8px);
            visibility: hidden;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .inspection-beam-pulse,
          .status-fade-submitted,
          .status-fade-released {
            animation: none !important;
          }
          .status-fade-submitted { display: none !important; }
          .status-fade-released { opacity: 1 !important; visibility: visible !important; transform: none !important; }
        }
      `}</style>
    </div>
  );
}
