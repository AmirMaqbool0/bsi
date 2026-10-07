'use client';

import React from 'react';

// Six floating discipline tiles with bespoke animated icons
const floatingTiles = [
  {
    name: 'AI Solutions',
    rotation: 9,
    duration: 6.8,
    delay: 0.2,
    top: '18%',
    left: '12%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E5FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <circle cx="12" cy="12" r="3.2" className="icon-ai-core" />
        <path
          className="icon-ai-rays"
          d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6l2.1-2.1"
        />
      </svg>
    ),
  },
  {
    name: 'Web Dev',
    rotation: -8,
    duration: 7.4,
    delay: 1.1,
    top: '32%',
    left: '7%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2B8ED2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <polyline className="icon-web-right" points="16 18 22 12 16 6" />
        <polyline className="icon-web-left" points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    name: 'Mobile Apps',
    rotation: 11,
    duration: 6.5,
    delay: 2.3,
    top: '68%',
    left: '11%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E5FA8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <g className="icon-phone-device">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <circle cx="12" cy="18" r="0.9" fill="#1E5FA8" className="icon-phone-dot" />
        </g>
      </svg>
    ),
  },
  {
    name: 'SEO & Growth',
    rotation: -10,
    duration: 7.9,
    delay: 0.8,
    top: '20%',
    right: '11%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2A78BE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <polyline className="icon-seo-line" points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline className="icon-seo-arrow" points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    name: 'Marketing Systems',
    rotation: 8,
    duration: 8.2,
    delay: 1.7,
    top: '42%',
    right: '6%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1E6FB8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <g className="icon-bell-group">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Design & Brand',
    rotation: -11,
    duration: 6.4,
    delay: 2.8,
    top: '72%',
    right: '12%',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#123F73" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
        <g className="icon-pen-group">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" className="icon-pen-vertex" fill="#123F73" />
        </g>
      </svg>
    ),
  },
];

export function HeroFloatingTiles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[2] hidden lg:block"
      aria-hidden="true"
    >
      {floatingTiles.map((tile, idx) => (
        <div
          key={idx}
          className="absolute flex items-center justify-center w-[46px] h-[46px] rounded-[12px] bg-white border border-[rgba(16,38,72,0.12)] shadow-[0_1px_2px_rgba(16,38,72,.05),0_14px_30px_-22px_rgba(16,38,72,.35)] group"
          style={{
            top: tile.top,
            left: tile.left,
            right: tile.right,
            transform: `rotate(${tile.rotation}deg)`,
            animation: `float-bob-${idx} ${tile.duration}s ease-in-out infinite alternate`,
            animationDelay: `${tile.delay}s`,
          }}
          title={tile.name}
        >
          {tile.icon}
        </div>
      ))}

      <style jsx>{`
        ${floatingTiles
          .map(
            (tile, idx) => `
          @keyframes float-bob-${idx} {
            0% {
              transform: translateY(0px) rotate(${tile.rotation}deg);
            }
            50% {
              transform: translateY(-14px) rotate(${tile.rotation + 2}deg);
            }
            100% {
              transform: translateY(6px) rotate(${tile.rotation - 2}deg);
            }
          }
        `
          )
          .join('\n')}

        /* 1. AI Solutions: rotating rays & core pulse */
        :global(.icon-ai-rays) {
          transform-origin: 12px 12px;
          animation: icon-ai-spin 12s linear infinite;
        }
        :global(.icon-ai-core) {
          transform-origin: 12px 12px;
          animation: icon-ai-pulse 2.8s ease-in-out infinite;
        }
        @keyframes icon-ai-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes icon-ai-pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.15);
            opacity: 1;
          }
        }

        /* 2. Web Dev: expanding code brackets */
        :global(.icon-web-left) {
          animation: icon-web-left-anim 2.4s ease-in-out infinite;
        }
        :global(.icon-web-right) {
          animation: icon-web-right-anim 2.4s ease-in-out infinite;
        }
        @keyframes icon-web-left-anim {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-2px);
          }
        }
        @keyframes icon-web-right-anim {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(2px);
          }
        }

        /* 3. Mobile Apps: haptic chime & status beacon */
        :global(.icon-phone-device) {
          transform-origin: 12px 20px;
          animation: icon-phone-haptic 4.2s ease-in-out infinite;
        }
        :global(.icon-phone-dot) {
          animation: icon-phone-dot-pulse 2.1s ease-in-out infinite;
        }
        @keyframes icon-phone-haptic {
          0%, 78%, 100% {
            transform: rotate(0deg);
          }
          82% {
            transform: rotate(-3.5deg);
          }
          86% {
            transform: rotate(3.5deg);
          }
          90% {
            transform: rotate(-2deg);
          }
          94% {
            transform: rotate(2deg);
          }
          97% {
            transform: rotate(0deg);
          }
        }
        @keyframes icon-phone-dot-pulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }

        /* 4. SEO & Growth: ascending trend trajectory */
        :global(.icon-seo-arrow) {
          animation: icon-seo-arrow-boost 2.2s ease-in-out infinite;
        }
        :global(.icon-seo-line) {
          animation: icon-seo-line-glow 2.2s ease-in-out infinite;
        }
        @keyframes icon-seo-arrow-boost {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(2px, -2px);
          }
        }
        @keyframes icon-seo-line-glow {
          0%, 100% {
            opacity: 0.75;
          }
          50% {
            opacity: 1;
          }
        }

        /* 5. Marketing: bell swing chime */
        :global(.icon-bell-group) {
          transform-origin: 12px 3px;
          animation: icon-bell-ring 4.6s ease-in-out infinite;
        }
        @keyframes icon-bell-ring {
          0%, 70%, 100% {
            transform: rotate(0deg);
          }
          74% {
            transform: rotate(-11deg);
          }
          79% {
            transform: rotate(11deg);
          }
          84% {
            transform: rotate(-7deg);
          }
          89% {
            transform: rotate(6deg);
          }
          93% {
            transform: rotate(-2deg);
          }
          96% {
            transform: rotate(0deg);
          }
        }

        /* 6. Design & Brand: vector pen tool glide & vertex anchor */
        :global(.icon-pen-group) {
          transform-origin: 2px 2px;
          animation: icon-pen-draw 3.8s ease-in-out infinite;
        }
        :global(.icon-pen-vertex) {
          animation: icon-pen-vertex-pulse 2.2s ease-in-out infinite;
        }
        @keyframes icon-pen-draw {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          35% {
            transform: translate(1px, 1px) rotate(3.5deg);
          }
          70% {
            transform: translate(-1px, 0.5px) rotate(-3deg);
          }
        }
        @keyframes icon-pen-vertex-pulse {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          div,
          :global(.icon-ai-rays),
          :global(.icon-ai-core),
          :global(.icon-web-left),
          :global(.icon-web-right),
          :global(.icon-phone-device),
          :global(.icon-phone-dot),
          :global(.icon-seo-arrow),
          :global(.icon-seo-line),
          :global(.icon-bell-group),
          :global(.icon-pen-group),
          :global(.icon-pen-vertex) {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
