'use client';

import React from 'react';

// 12 circuit traces distributed on outer flanks to keep the center content completely clean
const tracesConfig = [
  // Top traces (descending from top on outer flanks)
  { x: -520, height: 260, direction: 'down', duration: 5.2, delay: 0.4, from: 'top' },
  { x: -420, height: 320, direction: 'down', duration: 5.8, delay: 1.2, from: 'top', hasDot: true },
  { x: -320, height: 210, direction: 'down', duration: 4.6, delay: 2.1, from: 'top' },
  { x: 320, height: 230, direction: 'down', duration: 4.8, delay: 0.8, from: 'top' },
  { x: 420, height: 340, direction: 'down', duration: 6.2, delay: 1.9, from: 'top', hasDot: true },
  { x: 520, height: 280, direction: 'down', duration: 5.4, delay: 2.7, from: 'top' },

  // Subtle short top accent traces (stop high above headline)
  { x: -140, height: 90, direction: 'down', duration: 4.2, delay: 0.6, from: 'top' },
  { x: 140, height: 95, direction: 'down', duration: 4.5, delay: 1.5, from: 'top' },

  // Outer flank bottom traces (rising only on the far edges, strictly away from center content)
  { x: -480, height: 160, direction: 'up', duration: 5.6, delay: 1.6, from: 'bottom', hasDot: true },
  { x: -360, height: 120, direction: 'up', duration: 4.9, delay: 0.3, from: 'bottom' },
  { x: 360, height: 130, direction: 'up', duration: 5.1, delay: 2.2, from: 'bottom' },
  { x: 480, height: 170, direction: 'up', duration: 6.0, delay: 1.0, from: 'bottom', hasDot: true },
];

export function HeroCircuitField() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[1]"
      aria-hidden="true"
    >
      <div className="relative w-full h-full">
        {tracesConfig.map((trace, idx) => {
          const isTop = trace.from === 'top';
          return (
            <div
              key={idx}
              className="absolute left-1/2 -translate-x-1/2 w-[1px] overflow-hidden"
              style={{
                transform: `translateX(calc(-50% + ${trace.x}px))`,
                top: isTop ? 0 : 'auto',
                bottom: !isTop ? 0 : 'auto',
                height: `${trace.height}px`,
                background: isTop
                  ? 'linear-gradient(to bottom, rgba(16,38,72,0.15) 0%, rgba(16,38,72,0.02) 90%, transparent 100%)'
                  : 'linear-gradient(to top, rgba(16,38,72,0.15) 0%, rgba(16,38,72,0.02) 90%, transparent 100%)',
              }}
            >
              {/* Travelling 84px pulse segment */}
              <div
                className="absolute w-full"
                style={{
                  height: '84px',
                  background:
                    'linear-gradient(to bottom, transparent 0%, #1E5FA8 50%, transparent 100%)',
                  animation: `circuit-travel-${trace.direction} ${trace.duration}s infinite linear`,
                  animationDelay: `${trace.delay}s`,
                }}
              />

              {/* Junction dot if specified */}
              {trace.hasDot && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#1E5FA8] shadow-[0_0_6px_rgba(30,95,168,0.6)]"
                  style={{
                    [isTop ? 'bottom' : 'top']: '0px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes circuit-travel-down {
          0% {
            top: -90px;
            opacity: 0;
          }
          20% {
            opacity: 0.9;
          }
          80% {
            opacity: 0.9;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
        @keyframes circuit-travel-up {
          0% {
            bottom: -90px;
            opacity: 0;
          }
          20% {
            opacity: 0.9;
          }
          80% {
            opacity: 0.9;
          }
          100% {
            bottom: 100%;
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          div {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
