import React from 'react';
import Link from 'next/link';

interface LogoProps {
  showTagline?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
}

export function Logo({
  showTagline = false,
  className = '',
  size = 'md',
  theme = 'light',
}: LogoProps) {
  const markDimensions = {
    sm: { w: 32, h: 32 },
    md: { w: 38, h: 38 },
    lg: { w: 50, h: 50 },
  }[size];

  const isDark = theme === 'dark';

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-95 ${className}`}
      aria-label="BS Innovation — Home"
    >
      {/* Precision Brand SVG Mark */}
      <svg
        width={markDimensions.w}
        height={markDimensions.h}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bsi-grad-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#123F73" />
            <stop offset="100%" stopColor="#1E5FA8" />
          </linearGradient>
          <linearGradient id="bsi-grad-mid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E5FA8" />
            <stop offset="60%" stopColor="#2A78BE" />
            <stop offset="100%" stopColor="#29ABE2" />
          </linearGradient>
          <linearGradient id="bsi-grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A78BE" />
            <stop offset="100%" stopColor="#5FC6EE" />
          </linearGradient>
          <linearGradient id="bsi-grad-light" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#29ABE2" />
            <stop offset="100%" stopColor="#5FC6EE" />
          </linearGradient>
        </defs>

        {/* Rounded square badge */}
        <rect
          x="1"
          y="1"
          width="98"
          height="98"
          rx="24"
          fill={isDark ? '#141C2B' : '#FFFFFF'}
          stroke={isDark ? 'rgba(255,255,255,0.14)' : 'rgba(16,38,72,0.12)'}
          strokeWidth="2"
        />

        {/* 'B' ribbon stem and loops */}
        <path
          d="M20 22C20 20 22 18 24 18H38C47 18 53 23 53 30C53 35 49 39 44 41C51 43 56 48 56 56C56 65 48 72 38 72H24C22 72 20 70 20 68V22Z"
          fill="url(#bsi-grad-mid)"
        />
        <path
          d="M28 26H37C42 26 46 29 46 34C46 38 42 41 37 41H28V26Z"
          fill={isDark ? '#141C2B' : '#FFFFFF'}
        />
        <path
          d="M28 47H38C44 47 48 51 48 57C48 62 44 65 38 65H28V47Z"
          fill={isDark ? '#141C2B' : '#FFFFFF'}
        />

        {/* 'S' dynamic intertwining ribbon */}
        <path
          d="M42 22C42 20 54 17 63 21C70 24 74 31 71 38C68 44 59 47 54 50C48 53 45 57 46 62C47 67 52 70 59 70C67 70 73 66 76 60L82 65C78 74 69 79 57 79C45 79 38 72 37 61C36 52 42 46 50 41C58 37 63 34 64 30C65 26 62 23 57 23C51 23 46 25 43 29L38 23C39 22 41 22 42 22Z"
          fill="url(#bsi-grad-cyan)"
        />

        {/* 'i' flourish ribbon & dot */}
        <circle cx="83" cy="24" r="5" fill="url(#bsi-grad-light)" />
        <path
          d="M78 36C80 34 85 36 86 40C88 47 88 56 87 63C86 69 88 73 93 75L90 81C82 79 78 73 79 64C80 57 80 48 78 42C77 39 77 37 78 36Z"
          fill="url(#bsi-grad-dark)"
        />
      </svg>

      {/* Brand Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center tracking-tight">
          <span
            className={`font-display text-[18px] font-700 tracking-[-0.03em] ${
              isDark ? 'text-white' : 'text-[#0A1424]'
            }`}
          >
            BS
          </span>
          <span
            className={`ml-1.5 font-display text-[18px] font-600 tracking-[0.04em] ${
              isDark ? 'text-white' : 'text-[#0A1424]'
            }`}
          >
            INNOVATION
          </span>
          <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#29ABE2]" />
        </div>
        {showTagline && (
          <span
            className={`text-eyebrow tracking-[0.14em] ${
              isDark ? 'text-white/60' : 'text-[#5A6B80]'
            }`}
          >
            Turning Ideas Into Innovation
          </span>
        )}
      </div>
    </Link>
  );
}
