import React from 'react';

export function HeroDome() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* 150%-wide circle, top -56%, 1px border rgba(16,38,72,.10), second ring inset 7%, pale radial fill */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full border border-[rgba(16,38,72,0.10)]"
        style={{
          width: '150%',
          paddingBottom: '150%',
          top: '-56%',
          background:
            'radial-gradient(50% 50% at 50% 50%, rgba(233, 242, 252, 0.45) 0%, rgba(242, 247, 253, 0.15) 70%, transparent 100%)',
        }}
      >
        {/* Second ring inset 7% */}
        <div
          className="absolute inset-[7%] rounded-full border border-[rgba(16,38,72,0.08)] border-dashed"
          style={{
            strokeDasharray: '4 6',
          }}
        />
      </div>
    </div>
  );
}
