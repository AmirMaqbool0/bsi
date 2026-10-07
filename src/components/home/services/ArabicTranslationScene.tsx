'use client';

import React from 'react';

export function ArabicTranslationScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-[#09121F] border border-[rgba(255,255,255,0.08)] overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(56, 189, 248, 0.12), transparent 55%),
          radial-gradient(circle at 80% 70%, rgba(30, 95, 168, 0.18), transparent 50%)
        `,
      }}
      aria-label="Animated Bidirectional Arabic and English Legal Translation Flow"
    >
      {/* Background Micro Grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 w-full max-w-[340px] flex flex-col justify-between h-[170px]">
        
        {/* Header Tag */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10 font-mono text-[10px]">
          <span className="text-slate-300 font-semibold">LEGAL LABEL TRANSLATION</span>
          <span className="text-sky-400 font-medium">GSO 9/2013 Standards</span>
        </div>

        {/* Bidirectional Translation Stage */}
        <div className="grid grid-cols-11 gap-2 items-center my-auto">
          
          {/* Left Side: English Source (5 cols) */}
          <div className="col-span-5 space-y-2 text-left font-mono">
            <div className="p-2 rounded-lg bg-[#0F1D30] border border-sky-400/30 shadow-xs">
              <p className="text-[10.5px] font-semibold text-slate-200">Certificate</p>
              <p className="text-[9px] text-sky-400/80">Conformity Standard</p>
            </div>
            <div className="p-2 rounded-lg bg-[#0F1D30] border border-white/10 shadow-xs">
              <p className="text-[10.5px] font-semibold text-slate-200">Ingredients</p>
              <p className="text-[9px] text-slate-400">Nutritional Facts</p>
            </div>
          </div>

          {/* Center Conduit: Animated Bidirectional Arrows & Floating Glyphs (1 col) */}
          <div className="col-span-1 flex flex-col items-center justify-center relative h-full">
            <div className="w-[1px] h-full bg-white/10 relative overflow-hidden">
              <span className="translation-pulse-line" />
            </div>

            <div className="my-1 w-6 h-6 rounded-full bg-[#142640] border border-sky-400/40 flex items-center justify-center text-sky-300 text-[10px] shadow-[0_0_8px_rgba(56,189,248,0.4)]">
              &harr;
            </div>

            <div className="w-[1px] h-full bg-white/10 relative overflow-hidden">
              <span className="translation-pulse-line-rev" />
            </div>
          </div>

          {/* Right Side: Arabic Translated Target (5 cols) */}
          <div className="col-span-5 space-y-2 text-right" dir="rtl">
            <div className="p-2 rounded-lg bg-[#0F1D30] border border-emerald-400/40 shadow-xs">
              <p className="text-[11px] font-bold text-slate-100 font-arabic">شهادة المطابقة</p>
              <p className="text-[9px] text-emerald-400/90 font-mono">معايير المواصفات</p>
            </div>
            <div className="p-2 rounded-lg bg-[#0F1D30] border border-white/10 shadow-xs">
              <p className="text-[11px] font-bold text-slate-100 font-arabic">المكونات الغذائية</p>
              <p className="text-[9px] text-slate-400 font-mono">الحقائق الغذائية</p>
            </div>
          </div>

        </div>

        {/* Footer Approval Stamp */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[9.5px]">
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            MoJ Ministry of Justice Certified
          </span>
          <span className="text-slate-400">GCC Conformity</span>
        </div>

      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        .translation-pulse-line {
          position: absolute;
          width: 1px;
          height: 12px;
          background: #38bdf8;
          box-shadow: 0 0 6px #38bdf8;
          animation: pulse-down 2.8s ease-in-out infinite;
        }
        .translation-pulse-line-rev {
          position: absolute;
          width: 1px;
          height: 12px;
          background: #34d399;
          box-shadow: 0 0 6px #34d399;
          animation: pulse-up 2.8s ease-in-out infinite;
        }

        @keyframes pulse-down {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes pulse-up {
          0% { bottom: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { bottom: 100%; opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .translation-pulse-line,
          .translation-pulse-line-rev {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
