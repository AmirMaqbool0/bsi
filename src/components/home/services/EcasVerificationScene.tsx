'use client';

import React from 'react';

export function EcasVerificationScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 45%, rgba(30, 95, 168, 0.25), transparent 60%),
          radial-gradient(circle at 10% 90%, rgba(56, 189, 248, 0.12), transparent 50%)
        `,
      }}
      aria-label="Animated ECAS / EDE Approval Shield"
    >
      {/* Background Radial Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Ring 1 - Outermost */}
        <div className="w-48 h-48 rounded-full border border-sky-500/15 border-dashed ecas-spin-slow" />
        {/* Ring 2 - Middle */}
        <div className="absolute w-36 h-36 rounded-full border border-sky-400/20 ecas-spin-reverse" />
        {/* Ring 3 - Innermost */}
        <div className="absolute w-24 h-24 rounded-full border border-sky-300/30" />
      </div>

      {/* Orbiting Particle Beacons */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-40 h-40 rounded-full relative ecas-spin-particle">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-1 h-1 rounded-full bg-cyan-300" />
        </div>
      </div>

      {/* Central Approval Shield Component */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        
        {/* Shield Icon Container */}
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-b from-[#162A45] to-[#0A1424] border border-sky-400/40 flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.25)] ecas-shield-float">
          {/* UAE Shield SVG */}
          <svg
            className="w-9 h-9 text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>

          {/* Glowing Inner Halo */}
          <div className="absolute inset-0 rounded-2xl bg-sky-400/10 animate-pulse pointer-events-none" />
        </div>

        {/* Dynamic Status Pill (Alternates: Reviewing -> Approved) */}
        <div className="mt-4 relative h-7 w-44">
          <div className="status-cycle-reviewing flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-[10.5px]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            <span>Reviewing Dossier...</span>
          </div>

          <div className="status-cycle-approved absolute inset-0 flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-[10.5px] shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-600">ECAS / EDE Approved ✓</span>
          </div>
        </div>

        {/* Standard Citation */}
        <p className="mt-2 font-mono text-[9px] text-slate-400">
          MoIAT Standards &bull; ISO/IEC 17065
        </p>
      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Slow rotation of outer ring */
        .ecas-spin-slow {
          animation: spin-cw 24s linear infinite;
        }
        .ecas-spin-reverse {
          animation: spin-ccw 16s linear infinite;
        }
        .ecas-spin-particle {
          animation: spin-cw 7s linear infinite;
        }

        @keyframes spin-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-ccw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        /* Gentle vertical floating for the central shield */
        .ecas-shield-float {
          animation: shield-levitate 4s ease-in-out infinite;
        }
        @keyframes shield-levitate {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        /* Status alternation: Reviewing -> Approved */
        .status-cycle-reviewing {
          animation: fade-reviewing 6s ease-in-out infinite;
        }
        .status-cycle-approved {
          animation: fade-approved 6s ease-in-out infinite;
        }

        @keyframes fade-reviewing {
          0%, 45% {
            opacity: 1;
            transform: scale(1);
            visibility: visible;
          }
          50%, 95% {
            opacity: 0;
            transform: scale(0.95);
            visibility: hidden;
          }
          100% {
            opacity: 1;
            transform: scale(1);
            visibility: visible;
          }
        }

        @keyframes fade-approved {
          0%, 45% {
            opacity: 0;
            transform: scale(0.95);
            visibility: hidden;
          }
          50%, 95% {
            opacity: 1;
            transform: scale(1);
            visibility: visible;
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
            visibility: hidden;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ecas-spin-slow,
          .ecas-spin-reverse,
          .ecas-spin-particle,
          .ecas-shield-float,
          .status-cycle-reviewing,
          .status-cycle-approved {
            animation: none !important;
          }
          .status-cycle-reviewing { display: none !important; }
          .status-cycle-approved { opacity: 1 !important; visibility: visible !important; }
        }
      `}</style>
    </div>
  );
}
