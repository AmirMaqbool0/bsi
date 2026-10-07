'use client';

import React from 'react';

export function WebVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-xl bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 15% 15%, rgba(163, 201, 242, 0.40), transparent 55%),
          radial-gradient(circle at 85% 85%, rgba(178, 214, 245, 0.35), transparent 50%)
        `,
      }}
      aria-label="Animated Responsive Web Development Structure"
    >
      {/* Background Matrix Guides */}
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

      {/* Browser Frame */}
      <div className="relative z-10 w-full max-w-[540px] rounded-xl bg-white/95 backdrop-blur-md border border-[rgba(16,38,72,0.12)] shadow-[0_10px_30px_-5px_rgba(16,38,72,0.08),0_4px_12px_rgba(16,38,72,0.04)] overflow-hidden flex flex-col">
        
        {/* Browser Top Navigation Bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#F8FAFC] border-b border-[rgba(16,38,72,0.08)]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>

          {/* URL Pill */}
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-[6px] bg-white border border-[rgba(16,38,72,0.08)] font-mono text-[9.5px] text-[#4A5A6E] shadow-2xs whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>bs-innovation.dev</span>
          </div>

          {/* Responsive Breakpoint Switcher Indicators */}
          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-[#EBF3FB] text-[#1E6FB8] border border-[rgba(30,95,168,0.20)] font-semibold responsive-indicator-cycle">
              Desktop
            </span>
          </div>
        </div>

        {/* Browser Content Area: Code Lines + Assembling Layout Blocks */}
        <div className="p-3 sm:p-4 grid grid-cols-12 gap-3 items-center relative overflow-hidden bg-white">
          
          {/* Left: Code Lines Appearing Gradually (5 Cols) */}
          <div className="col-span-5 space-y-1.5 font-mono text-[10px] leading-tight">
            <div className="flex items-center gap-1 text-[#4A5A6E]">
              <span className="text-[#1E6FB8] font-bold">&lt;</span>
              <span className="text-[#0A1424] font-semibold">App</span>
              <span className="text-[#1E6FB8] font-bold">&gt;</span>
            </div>
            {/* Gradual Code Bar 1 */}
            <div className="h-1.5 rounded bg-[#1E6FB8]/50 w-full code-line-anim-1" />
            {/* Gradual Code Bar 2 */}
            <div className="h-1.5 rounded bg-[#2B8ED2]/40 w-[85%] code-line-anim-2" />
            {/* Gradual Code Bar 3 */}
            <div className="h-1.5 rounded bg-emerald-500/50 w-[70%] code-line-anim-3" />
            <div className="flex items-center gap-1 text-[#4A5A6E] pt-1">
              <span className="text-[#1E6FB8] font-bold">&lt;/</span>
              <span className="text-[#0A1424] font-semibold">App</span>
              <span className="text-[#1E6FB8] font-bold">&gt;</span>
            </div>
          </div>

          {/* Right: Layout Blocks Smoothly Assembling (7 Cols) */}
          <div className="col-span-7 space-y-2 relative">
            
            {/* Nav Block (Snaps in) */}
            <div className="h-4 rounded-[6px] bg-[#F1F6FC] border border-[rgba(30,95,168,0.18)] flex items-center justify-between px-2 block-assemble-nav">
              <span className="w-10 h-1.5 rounded bg-[#1E6FB8]/70" />
              <div className="flex gap-1">
                <span className="w-3 h-1.5 rounded bg-[#1E6FB8]/25" />
                <span className="w-3 h-1.5 rounded bg-[#1E6FB8]/25" />
              </div>
            </div>

            {/* Assembling Content Grid (2 Columns) */}
            <div className="grid grid-cols-2 gap-1.5">
              {/* Left Hero Card Block */}
              <div className="h-12 rounded-[8px] bg-gradient-to-br from-[#EBF3FB] to-[#F5F9FD] border border-[rgba(30,95,168,0.14)] p-1.5 flex flex-col justify-between block-assemble-left">
                <div className="space-y-1">
                  <div className="w-12 h-2 rounded bg-[#1E6FB8]/80" />
                  <div className="w-16 h-1 rounded bg-[#4A5A6E]/30" />
                </div>
                <div className="w-8 h-2.5 rounded bg-[#1E5FA8] shadow-2xs" />
              </div>

              {/* Right Visual Tile Block */}
              <div className="h-12 rounded-[8px] bg-[#F8FAFC] border border-[rgba(16,38,72,0.08)] p-1.5 flex items-center justify-center relative overflow-hidden block-assemble-right">
                <div className="w-6 h-6 rounded-full border border-dashed border-[#1E6FB8]/40 animate-spin" style={{ animationDuration: '8s' }} />
                <div className="absolute w-2 h-2 rounded-full bg-[#1E6FB8] shadow-[0_0_6px_rgba(30,95,168,0.5)]" />
              </div>
            </div>

            {/* Subtle Animated Cursor Gliding Across Browser */}
            <div className="web-cursor-glide" aria-hidden="true">
              <svg className="w-3.5 h-3.5 text-[#0A1424] drop-shadow-[0_2px_4px_rgba(16,38,72,0.25)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 0l16 12-7 1.5 4.5 8.5-3 1.5-4.5-8.5-6 5.5z" />
              </svg>
            </div>

          </div>

        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Code lines appearing gradually */
        .code-line-anim-1 {
          animation: code-grow 3.5s ease-in-out infinite;
        }
        .code-line-anim-2 {
          animation: code-grow 3.5s ease-in-out infinite 0.4s;
        }
        .code-line-anim-3 {
          animation: code-grow 3.5s ease-in-out infinite 0.8s;
        }
        @keyframes code-grow {
          0% { width: 0%; opacity: 0.2; }
          30%, 85% { width: 100%; opacity: 1; }
          100% { width: 100%; opacity: 0.9; }
        }

        /* Layout blocks assembling smoothly */
        .block-assemble-nav {
          animation: assemble-down 4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
        .block-assemble-left {
          animation: assemble-left 4s cubic-bezier(0.16, 1, 0.3, 1) infinite 0.2s;
        }
        .block-assemble-right {
          animation: assemble-right 4s cubic-bezier(0.16, 1, 0.3, 1) infinite 0.4s;
        }

        @keyframes assemble-down {
          0% { transform: translateY(-8px); opacity: 0; }
          25%, 85% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes assemble-left {
          0% { transform: translateX(-10px) scale(0.95); opacity: 0; }
          25%, 85% { transform: translateX(0) scale(1); opacity: 1; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }
        @keyframes assemble-right {
          0% { transform: translateX(10px) scale(0.95); opacity: 0; }
          25%, 85% { transform: translateX(0) scale(1); opacity: 1; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }

        /* Cursor glide and click interaction */
        .web-cursor-glide {
          position: absolute;
          z-index: 30;
          animation: cursor-movement 5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes cursor-movement {
          0% { top: 75%; left: 80%; opacity: 0; }
          20% { top: 60%; left: 60%; opacity: 1; }
          45% { top: 25%; left: 30%; opacity: 1; transform: scale(0.9); }
          75% { top: 50%; left: 25%; opacity: 1; transform: scale(1); }
          100% { top: 75%; left: 80%; opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .code-line-anim-1,
          .code-line-anim-2,
          .code-line-anim-3,
          .block-assemble-nav,
          .block-assemble-left,
          .block-assemble-right,
          .web-cursor-glide {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
