'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from '@/components/ui/MagneticButton';
gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => { const node = root.current; if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const words = node.querySelectorAll<HTMLElement>('.hero-title i'); const ctx = gsap.context(() => { gsap.fromTo(words, { yPercent: 112 }, { yPercent: 0, duration: 1.1, stagger: .08, ease: 'power4.out', delay: .25 }); gsap.fromTo('.hero-bottom', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, delay: .65, duration: .8, ease: 'power3.out' }); gsap.to('.hero-visual', { scale: 1.25, y: -80, ease: 'none', scrollTrigger: { trigger: node, start: 'top top', end: 'bottom bottom', scrub: 1.1 } }); gsap.to('.hero-content', { y: -50, autoAlpha: .35, ease: 'none', scrollTrigger: { trigger: node, start: '42% top', end: 'bottom bottom', scrub: true } }); }, node); return () => ctx.revert(); }, []);
  return <section ref={root} className="hero" id="top" aria-labelledby="hero-title"><div className="hero-stage"><div className="hero-grid" /><div className="hero-artwork" aria-hidden="true"><Image src="/images/visuals/signal-architecture.png" alt="" fill priority sizes="100vw" /></div><div className="hero-glow" /><div className="container hero-content"><div className="hero-kicker">BSi Innovation / Digital systems studio</div><h1 id="hero-title" className="hero-title"><span><i>TURN IDEAS</i></span><br /><span><i>INTO <b className="accent">MOMENTUM.</b></i></span></h1><div className="hero-bottom"><div><p className="hero-copy">We build digital systems, products, brands and intelligent solutions that give ambitious businesses a sharper next move.</p><div className="hero-actions"><MagneticButton href="#contact">Start a Project</MagneticButton><MagneticButton href="#services" variant="ghost">Explore capabilities</MagneticButton></div></div><div className="hero-index">Scroll to connect the system</div></div></div><div className="hero-visual" aria-hidden="true"><div className="signal-orbit" /><div className="signal-orbit signal-orbit--two" /><div className="signal-orbit signal-orbit--three" /><div className="signal-core">BSi<small>signal / in motion</small></div></div></div></section>;
}
