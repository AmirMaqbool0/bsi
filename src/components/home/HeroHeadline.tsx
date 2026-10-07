'use client';

import React, { useState, useEffect } from 'react';
import { useMotion } from '@/components/motion/MotionProvider';

export function HeroHeadline() {
  const fullSecondLine = 'all in one studio.';
  const [typedText, setTypedText] = useState(fullSecondLine);
  const [isTyping, setIsTyping] = useState(false);
  const { prefersReducedMotion } = useMotion();

  useEffect(() => {
    // If reduced motion is requested, do not run the typing replay
    if (prefersReducedMotion) {
      setTypedText(fullSecondLine);
      return;
    }

    // SSR delivered the full sentence already. On client mount, start the typewriter replay:
    setTypedText('');
    setIsTyping(true);

    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex += 1;
      setTypedText(fullSecondLine.slice(0, currentIndex));

      if (currentIndex >= fullSecondLine.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <h1
      aria-label="Your entire product team, all in one studio."
      className="text-hero-h1 text-[#0A1424] max-w-4xl tracking-[-0.04em]"
    >
      Your entire product team,
      <br />
      <span className="relative inline-block text-gradient-brand">
        {typedText}
        {/* Blinking caret */}
        <span
          className={`inline-block w-[3px] h-[0.85em] align-middle ml-1 bg-[#1E5FA8] ${
            isTyping ? 'animate-pulse' : 'opacity-80 animate-ping duration-1000'
          }`}
          aria-hidden="true"
        />
      </span>
    </h1>
  );
}
