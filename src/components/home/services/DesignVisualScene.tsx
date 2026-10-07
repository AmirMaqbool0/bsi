'use client';

import React from 'react';

export function DesignVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-xl bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(163, 201, 242, 0.40), transparent 55%),
          radial-gradient(circle at 80% 80%, rgba(199, 210, 254, 0.35), transparent 50%)
        `,
      }}
      aria-label="Animated Design System Tokens and Creative Vector Layout Guides"
    >
      {/* Background Blueprint Grid Lines */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(30, 95, 168, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(30, 95, 168, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 w-full max-w-[340px] h-[180px] flex flex-col justify-between">
        
        {/* Top Header: Design System Spec & Swatches */}
        <div className="flex items-center justify-between pb-2 border-b border-[rgba(16,38,72,0.08)]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#0A1424]">
            <span className="w-2 h-2 rounded-full bg-[#1E6FB8]" />
            <span className="font-semibold">DESIGN TOKENS</span>
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {[
              { color: '#1E5FA8', id: 's1' },
              { color: '#38BDF8', id: 's2' },
              { color: '#10B981', id: 's3' },
              { color: '#F59E0B', id: 's4' },
            ].map((swatch) => (
              <span
                key={swatch.id}
                className="w-4 h-4 rounded-full border border-white shadow-2xs swatch-highlight"
                style={{ backgroundColor: swatch.color }}
              />
            ))}
          </div>
        </div>

        {/* Live Arranging Composition Canvas */}
        <div className="relative w-full h-[110px] my-auto flex items-center justify-center">
          
          {/* Animated SVG Bezier Handle Curve */}
          <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="0 0 340 110">
            <path
              d="M 40,80 Q 170,10 300,75"
              fill="none"
              stroke="#1E6FB8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.6"
            />
            <line x1="40" y1="80" x2="60" y2="45" stroke="#1E6FB8" strokeWidth="1" opacity="0.4" />
            <circle cx="60" cy="45" r="3" fill="#1E6FB8" />
            <line x1="300" y1="75" x2="280" y2="40" stroke="#1E6FB8" strokeWidth="1" opacity="0.4" />
            <circle cx="280" cy="40" r="3" fill="#1E6FB8" />
          </svg>

          {/* Component Primitive 1: Typography Block (Left) */}
          <div className="absolute left-3 top-2 p-2 rounded-[8px] bg-white border border-[rgba(16,38,72,0.12)] shadow-sm font-mono text-[9px] shape-float-1">
            <span className="text-[#1E6FB8] font-bold block text-[11px]">Aa 58px</span>
            <span className="text-[#4A5A6E]">Space Grotesk</span>
          </div>

          {/* Component Primitive 2: Dynamic Action Button (Center) */}
          <div className="relative z-10 px-3.5 py-1.5 rounded-[8px] bg-gradient-to-r from-[#1E5FA8] to-[#2B8ED2] text-white font-mono text-[10px] font-semibold shadow-[0_4px_14px_rgba(30,95,168,0.25)] flex items-center gap-2 whitespace-nowrap shape-float-center">
            <span>Primary Action</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          </div>

          {/* Component Primitive 3: Auto-Layout Frame (Right) */}
          <div className="absolute right-3 bottom-2 p-2 rounded-[8px] bg-white border border-emerald-200 shadow-sm font-mono text-[9px] text-emerald-700 shape-float-2">
            <span className="block font-semibold">Auto-Layout</span>
            <span className="text-[#4A5A6E]">8px Grid &bull; WCAG AA</span>
          </div>

          {/* Animated Pen Tool / Vector Guide Tool */}
          <div className="design-pen-tool" aria-hidden="true">
            <svg className="w-4 h-4 text-[#1E5FA8] drop-shadow-[0_2px_4px_rgba(30,95,168,0.3)]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
          </div>

        </div>

        {/* Footer Specification */}
        <div className="flex items-center justify-between pt-1.5 border-t border-[rgba(16,38,72,0.08)] font-mono text-[9.5px]">
          <span className="text-[#1E6FB8] font-semibold">Figma Token Sync</span>
          <span className="text-emerald-700 font-medium">100% Component Blueprint</span>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Swatch soft breathing pulse */
        .swatch-highlight {
          animation: swatch-glow 3s ease-in-out infinite;
        }
        @keyframes swatch-glow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); filter: drop-shadow(0 0 4px rgba(30, 95, 168, 0.4)); }
        }

        /* Pen tool motion along guide path */
        .design-pen-tool {
          position: absolute;
          z-index: 25;
          offset-path: path('M 40,80 Q 170,10 300,75');
          animation: pen-draw 4.5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes pen-draw {
          0% { offset-distance: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }

        /* Subtle shape arrangement floating */
        .shape-float-1 { animation: shape-bob 4s ease-in-out infinite; }
        .shape-float-2 { animation: shape-bob 4s ease-in-out infinite 1s; }
        .shape-float-center { animation: shape-bob 4s ease-in-out infinite 0.5s; }

        @keyframes shape-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .swatch-highlight,
          .design-pen-tool,
          .shape-float-1,
          .shape-float-2,
          .shape-float-center {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
