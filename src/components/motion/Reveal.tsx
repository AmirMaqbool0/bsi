'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) { const ref = useRef<HTMLDivElement>(null); useEffect(() => { const node = ref.current; if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const context = gsap.context(() => { gsap.fromTo(node, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .9, delay, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 86%', once: true } }); }, node); return () => context.revert(); }, [delay]); return <div ref={ref} className={className}>{children}</div>; }
