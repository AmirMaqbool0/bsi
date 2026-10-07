'use client';

import React from 'react';

export function AppsVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-xl bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 25%, rgba(163, 201, 242, 0.45), transparent 60%),
          radial-gradient(circle at 80% 80%, rgba(178, 214, 245, 0.35), transparent 50%)
        `,
      }}
      aria-label="Animated Mobile App Smartphone Outline and Fluid Interface Transitions"
    >
      {/* Background Subtle Wave Grid */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(16, 38, 72, 0.12) 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }}
      />

      {/* Smartphone Device Outline */}
      <div className="relative z-10 w-[175px] h-[200px] rounded-[22px] bg-white border-2 border-[rgba(16,38,72,0.16)] p-2 shadow-[0_14px_34px_rgba(16,38,72,0.12),0_2px_8px_rgba(16,38,72,0.06)] flex flex-col justify-between overflow-hidden">
        
        {/* Phone Dynamic Island / Notch */}
        <div className="w-12 h-3 mx-auto rounded-full bg-[#0A1424] flex items-center justify-center gap-1 z-20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="w-1 h-1 rounded-full bg-sky-400" />
        </div>

        {/* Sliding Screen Viewport */}
        <div className="relative flex-1 my-1.5 rounded-[14px] overflow-hidden bg-[#F8FAFC] border border-[rgba(16,38,72,0.08)]">
          
          {/* SCREEN A: Card & Transaction Surface */}
          <div className="absolute inset-0 p-2.5 flex flex-col justify-between app-screen-slide-a">
            {/* Abstract Header Card */}
            <div className="p-2 rounded-lg bg-gradient-to-r from-[#1E5FA8] to-[#2B8ED2] text-white shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="w-8 h-1.5 rounded bg-white/80" />
                <span className="w-3.5 h-3.5 rounded-full bg-white/30" />
              </div>
              <div className="w-16 h-3 rounded bg-white mt-2 font-mono font-bold" />
            </div>

            {/* Abstract List Items */}
            <div className="space-y-1.5 my-auto">
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-white border border-[rgba(16,38,72,0.06)] shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-[#EBF3FB] flex items-center justify-center text-[8px] text-[#1E6FB8] font-bold">✓</span>
                  <span className="w-12 h-1.5 rounded bg-slate-300" />
                </div>
                <span className="w-6 h-1.5 rounded bg-emerald-500" />
              </div>

              <div className="flex items-center justify-between p-1.5 rounded-lg bg-white border border-[rgba(16,38,72,0.06)] shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-[#EBF3FB] flex items-center justify-center text-[8px] text-[#1E6FB8] font-bold">⚡</span>
                  <span className="w-14 h-1.5 rounded bg-slate-300" />
                </div>
                <span className="w-5 h-1.5 rounded bg-emerald-500" />
              </div>
            </div>

            {/* Bottom Action Pill */}
            <div className="w-full h-5 rounded-[6px] bg-[#1E6FB8]/15 border border-[#1E6FB8]/25 flex items-center justify-center">
              <span className="w-14 h-1.5 rounded bg-[#1E6FB8]" />
            </div>
          </div>

          {/* SCREEN B: Analytics & Toggle Surface */}
          <div className="absolute inset-0 p-2.5 flex flex-col justify-between app-screen-slide-b">
            {/* Abstract Metric Circular Chart */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-[rgba(16,38,72,0.06)] shadow-2xs">
              <div className="space-y-1">
                <span className="block w-10 h-1.5 rounded bg-slate-300" />
                <span className="block w-14 h-2.5 rounded bg-[#1E6FB8]" />
              </div>
              <div className="w-7 h-7 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" style={{ animationDuration: '6s' }} />
            </div>

            {/* Abstract Toggle Switch Row */}
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-[rgba(16,38,72,0.06)]">
              <span className="w-16 h-1.5 rounded bg-slate-300" />
              <div className="w-7 h-3.5 rounded-[4px] bg-emerald-500/20 p-0.5 flex items-center justify-end">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-500 shadow-2xs" />
              </div>
            </div>

            {/* Bottom Action */}
            <div className="w-full h-5 rounded-[6px] bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <span className="w-16 h-1.5 rounded bg-emerald-600" />
            </div>
          </div>

        </div>

        {/* Phone Bottom Home Bar Indicator */}
        <div className="w-14 h-1 mx-auto rounded-full bg-[#0A1424]/30 z-20" />

      </div>

      {/* Floating Abstract Notification Badge */}
      <div className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-[6px] bg-white/95 backdrop-blur-md border border-[rgba(30,95,168,0.20)] shadow-xs font-mono text-[9.5px] text-[#1E6FB8] font-semibold flex items-center gap-1.5 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
        <span>120Hz &bull; Fluid Gestures</span>
      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Smooth sliding transition between Screen A and Screen B */
        .app-screen-slide-a {
          animation: slide-cycle-a 6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .app-screen-slide-b {
          animation: slide-cycle-b 6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        @keyframes slide-cycle-a {
          0%, 42% {
            transform: translateX(0%);
            opacity: 1;
          }
          48%, 94% {
            transform: translateX(-110%);
            opacity: 0;
          }
          100% {
            transform: translateX(0%);
            opacity: 1;
          }
        }

        @keyframes slide-cycle-b {
          0%, 42% {
            transform: translateX(110%);
            opacity: 0;
          }
          48%, 94% {
            transform: translateX(0%);
            opacity: 1;
          }
          100% {
            transform: translateX(110%);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .app-screen-slide-a,
          .app-screen-slide-b {
            animation: none !important;
          }
          .app-screen-slide-a { opacity: 1 !important; transform: none !important; }
          .app-screen-slide-b { display: none !important; }
        }
      `}</style>
    </div>
  );
}
