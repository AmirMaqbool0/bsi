'use client';

import React from 'react';

export function AiVisualScene() {
  return (
    <div
      className="relative w-full h-[220px] sm:h-[250px] rounded-[20px] bg-gradient-to-br from-[#EEF4FB] via-[#F6F9FD] to-[#E8F2FC] border border-[rgba(16,38,72,0.08)] overflow-hidden flex items-center justify-center p-3 sm:p-5"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(163, 201, 242, 0.45), transparent 60%),
          radial-gradient(circle at 10% 20%, rgba(199, 210, 254, 0.35), transparent 50%)
        `,
      }}
      aria-label="Animated Intelligent Neural Network AI Core"
    >
      {/* Background Neural Web Grid */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(16, 38, 72, 0.12) 1px, transparent 1px)`,
          backgroundSize: '22px 22px',
        }}
      />

      {/* SVG Neural Mesh Network Canvas */}
      <div className="relative z-10 w-full max-w-[340px] h-[180px] flex items-center justify-center">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 340 180">
          <defs>
            {/* Core Gradient */}
            <radialGradient id="aiCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1E5FA8" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#6366F1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1E5FA8" stopOpacity="0" />
            </radialGradient>

            {/* Neural Lines Gradient */}
            <linearGradient id="neuralLineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E5FA8" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#6366F1" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Connected Neural Network Lines */}
          {/* Left Ingest Nodes to Core */}
          <line x1="45" y1="45" x2="170" y2="90" stroke="url(#neuralLineGrad)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="35" y1="90" x2="170" y2="90" stroke="url(#neuralLineGrad)" strokeWidth="1.5" />
          <line x1="45" y1="135" x2="170" y2="90" stroke="url(#neuralLineGrad)" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Core to Right Result Nodes */}
          <line x1="170" y1="90" x2="295" y2="45" stroke="url(#neuralLineGrad)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="170" y1="90" x2="305" y2="90" stroke="url(#neuralLineGrad)" strokeWidth="1.5" />
          <line x1="170" y1="90" x2="295" y2="135" stroke="url(#neuralLineGrad)" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Ingest Nodes (Left) */}
          <circle cx="45" cy="45" r="5" fill="#FFFFFF" stroke="#1E5FA8" strokeWidth="2" />
          <circle cx="35" cy="90" r="6" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2.5" />
          <circle cx="45" cy="135" r="5" fill="#FFFFFF" stroke="#1E5FA8" strokeWidth="2" />

          {/* Flowing Inflow Particles (Left -> Core) */}
          <circle cx="0" cy="0" r="3" fill="#1E5FA8" className="particle-inflow-1" />
          <circle cx="0" cy="0" r="3" fill="#6366F1" className="particle-inflow-2" />
          <circle cx="0" cy="0" r="3" fill="#1E5FA8" className="particle-inflow-3" />

          {/* Flowing Outflow Result Particles (Core -> Right) */}
          <circle cx="0" cy="0" r="3.5" fill="#10B981" className="particle-outflow-1" />
          <circle cx="0" cy="0" r="3.5" fill="#1E5FA8" className="particle-outflow-2" />
          <circle cx="0" cy="0" r="3.5" fill="#10B981" className="particle-outflow-3" />

          {/* Output Result Nodes (Right) */}
          <circle cx="295" cy="45" r="5" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <circle cx="305" cy="90" r="6" fill="#FFFFFF" stroke="#1E5FA8" strokeWidth="2.5" />
          <circle cx="295" cy="135" r="5" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />

          {/* Central Pulsing AI Core */}
          {/* Outer Halo */}
          <circle cx="170" cy="90" r="28" fill="url(#aiCoreGlow)" className="ai-core-halo" />
          {/* Inner Core Rings */}
          <circle cx="170" cy="90" r="16" fill="#FFFFFF" stroke="#1E5FA8" strokeWidth="2" />
          <circle cx="170" cy="90" r="9" fill="#1E5FA8" className="ai-core-inner-pulse" />
        </svg>

        {/* Floating Top Telemetry Badge */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[6px] bg-white/95 backdrop-blur-md border border-[rgba(30,95,168,0.20)] font-mono text-[9.5px] text-[#1E6FB8] font-semibold flex items-center gap-1.5 shadow-xs whitespace-nowrap z-20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1E6FB8] shrink-0" />
          <span>Neural Engine &bull; Sub-150ms</span>
        </div>

        {/* Floating Bottom Metric Labels */}
        <div className="absolute bottom-2 inset-x-4 flex items-center justify-between font-mono text-[9.5px]">
          <span className="text-[#1E6FB8] font-semibold">Vector Stream In</span>
          <span className="text-emerald-600 font-semibold">Autonomous Output</span>
        </div>
      </div>

      {/* Embedded CSS Animations */}
      <style jsx>{`
        /* Particles flowing inward to the core */
        .particle-inflow-1 {
          offset-path: path('M 45,45 L 170,90');
          animation: travel-inflow 2.8s linear infinite;
        }
        .particle-inflow-2 {
          offset-path: path('M 35,90 L 170,90');
          animation: travel-inflow 2.8s linear infinite 0.7s;
        }
        .particle-inflow-3 {
          offset-path: path('M 45,135 L 170,90');
          animation: travel-inflow 2.8s linear infinite 1.4s;
        }

        @keyframes travel-inflow {
          0% { offset-distance: 0%; opacity: 0.1; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }

        /* Result particles flowing outward from the core */
        .particle-outflow-1 {
          offset-path: path('M 170,90 L 295,45');
          animation: travel-outflow 2.8s linear infinite 0.3s;
        }
        .particle-outflow-2 {
          offset-path: path('M 170,90 L 305,90');
          animation: travel-outflow 2.8s linear infinite 1.0s;
        }
        .particle-outflow-3 {
          offset-path: path('M 170,90 L 295,135');
          animation: travel-outflow 2.8s linear infinite 1.7s;
        }

        @keyframes travel-outflow {
          0% { offset-distance: 0%; opacity: 0; }
          20% { opacity: 1; }
          85% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0.1; }
        }

        /* Central AI Core gentle pulsation */
        .ai-core-halo {
          animation: core-breathe 3s ease-in-out infinite;
          transform-origin: 170px 90px;
        }
        .ai-core-inner-pulse {
          animation: inner-pulse 3s ease-in-out infinite;
        }

        @keyframes core-breathe {
          0%, 100% {
            transform: scale(0.9);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.85;
          }
        }
        @keyframes inner-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 3px rgba(30, 95, 168, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 8px rgba(30, 95, 168, 0.8));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .particle-inflow-1,
          .particle-inflow-2,
          .particle-inflow-3,
          .particle-outflow-1,
          .particle-outflow-2,
          .particle-outflow-3,
          .ai-core-halo,
          .ai-core-inner-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
