'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { DIGITAL_SERVICES_DATA, ServiceItem } from './services/servicesData';

interface BentoCardProps {
  service: ServiceItem;
}

function BentoCard({ service }: BentoCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <Link
      ref={cardRef}
      href={service.href}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col justify-between h-full p-6 sm:p-8 rounded-2xl bg-white/95 backdrop-blur-md border border-[rgba(16,38,72,0.12)] shadow-[0_4px_24px_-6px_rgba(16,38,72,0.06),0_12px_32px_-10px_rgba(16,38,72,0.06)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#1E5FA8]/60 hover:shadow-[0_24px_50px_-12px_rgba(30,95,168,0.20)]"
    >
      {/* Interactive Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
        style={{
          background:
            'radial-gradient(650px circle at var(--mouse-x, 100px) var(--mouse-y, 100px), rgba(30, 95, 168, 0.12), transparent 45%)',
        }}
        aria-hidden="true"
      />

      {/* Top Ambient Highlight Beam on Hover */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1E5FA8]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
        aria-hidden="true"
      />

      {/* Card Header & Content */}
      <div className="flex flex-col relative z-10">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E6FB8] bg-[#EBF3FB] px-2.5 py-1 rounded-[6px] border border-[rgba(30,95,168,0.14)] whitespace-nowrap shrink-0 transition-colors duration-300 group-hover:border-[#1E5FA8]/30 group-hover:bg-[#E3EFFB]">
            {service.tagline}
          </span>
          <span className="font-mono text-[13px] font-bold text-slate-400 shrink-0 group-hover:text-[#1E6FB8] transition-colors duration-300">
            {service.number}
          </span>
        </div>

        <h3 className="font-display text-[25px] sm:text-[28px] font-600 tracking-[-0.03em] text-[#0A1424] group-hover:text-[#1E6FB8] transition-colors duration-300">
          {service.title}
        </h3>

        <p className="mt-2.5 font-body text-[14.5px] sm:text-[15px] text-[#4A5A6E] leading-relaxed">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4 font-mono text-[11px]">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#F2F6FB] px-2.5 py-1 rounded-[5px] border border-[rgba(16,38,72,0.06)] text-[#1E6FB8] font-semibold transition-colors duration-300 group-hover:bg-[#EBF3FB] group-hover:border-[rgba(30,95,168,0.18)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Real Visual Image Window with Smooth Zoom Transition */}
      <div className="relative w-full h-[220px] sm:h-[260px] rounded-xl overflow-hidden mt-6 bg-[#040e1f] border border-[rgba(16,38,72,0.10)] shadow-[0_4px_16px_rgba(0,0,0,0.06)] group-hover:border-[#1E5FA8]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-106 group-hover:brightness-105"
        />

        {/* Cinematic Atmospheric Vignette & Contrast Overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020812]/80 via-[#020812]/20 to-transparent opacity-65 group-hover:opacity-40 transition-opacity duration-500 ease-out"
          aria-hidden="true"
        />

        {/* Floating Glassmorphic Telemetry Pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#020812]/60 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] tracking-wider uppercase flex items-center gap-1.5 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4fffd0] animate-pulse" />
          <span>{service.badge}</span>
        </div>

        {/* Corner Viewfinder Accents on Hover */}
        <div className="pointer-events-none absolute inset-3 border border-white/0 group-hover:border-white/25 rounded-lg transition-all duration-500 ease-out" />
      </div>

      {/* Action Footer with Arrow Slide Transition */}
      <div className="mt-6 pt-4 border-t border-[rgba(16,38,72,0.08)] flex items-center justify-between font-body text-[13.5px] font-semibold text-[#1E6FB8] group-hover:text-[#123F73] transition-colors duration-300">
        <span>{service.actionLabel}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </div>
    </Link>
  );
}

export function CapabilitiesBento() {
  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-32 bg-[#F6F9FD] overflow-hidden border-b border-[rgba(16,38,72,0.08)]"
      style={{
        backgroundImage: `
          radial-gradient(85% 75% at 5% 10%, rgba(163,201,242,.45), transparent 55%),
          radial-gradient(80% 70% at 95% 85%, rgba(178,214,245,.40), transparent 50%),
          radial-gradient(50% 50% at 50% 50%, rgba(225,238,252,.35), transparent 70%)
        `,
      }}
      aria-label="Digital Products, Brands and Intelligent Systems"
    >
      {/* Background Architectural Grid Lines */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(16, 38, 72, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 38, 72, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="site-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* Section Header                                                            */}
        {/* ========================================================================= */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white/95 border border-[rgba(16,38,72,0.12)] shadow-2xs mb-5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#1E6FB8] font-semibold whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#1E6FB8] animate-pulse shrink-0" />
              <span>SERVICES &amp; ENGINEERING</span>
            </div>

            <h2 className="font-display text-[clamp(32px,4.5vw,56px)] font-500 tracking-[-0.035em] leading-[1.10] text-[#0A1424] text-balance">
              We build digital products, brands &amp; intelligent systems.
            </h2>

            <p className="mt-4 font-mono text-[13px] sm:text-[14px] text-[#1E6FB8] font-600 uppercase tracking-[0.14em] text-balance">
              Web &bull; Apps &bull; AI Solutions &bull; SEO &bull; Marketing &bull; Design
            </p>

            <p className="mt-4 text-[16px] sm:text-[17px] text-[#4A5A6E] max-w-[58ch] mx-auto leading-relaxed">
              Engineered, designed, and shipped by one dedicated product team that stays on after launch to scale your operations.
            </p>

            <div className="mt-7 flex items-center justify-center">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/95 border border-[rgba(16,38,72,0.12)] shadow-2xs font-body text-[13.5px] font-500 text-[#1E6FB8] hover:text-[#123F73] hover:border-[#1E5FA8]/40 hover:shadow-xs transition-all duration-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1E5FA8]"
              >
                <span>Explore all studio disciplines</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* ========================================================================= */}
        {/* Bento Grid: Asymmetric 3-Column Mosaic with Real Visual Images            */}
        {/* ========================================================================= */}
        <div className="relative">
          {/* Engineering Crosshair (+) Accent Marks */}
          <div className="hidden lg:block pointer-events-none absolute -top-4 -left-4 font-mono text-[14px] text-[#1E6FB8]/40 select-none">+</div>
          <div className="hidden lg:block pointer-events-none absolute -top-4 -right-4 font-mono text-[14px] text-[#1E6FB8]/40 select-none">+</div>
          <div className="hidden lg:block pointer-events-none absolute -bottom-4 -left-4 font-mono text-[14px] text-[#1E6FB8]/40 select-none">+</div>
          <div className="hidden lg:block pointer-events-none absolute -bottom-4 -right-4 font-mono text-[14px] text-[#1E6FB8]/40 select-none">+</div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">

            {/* ROW 1: Web (2 Cols) */}
            <ScrollReveal delay={0.05} className="md:col-span-2 lg:col-span-2 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[0]} />
            </ScrollReveal>

            {/* ROW 1: Apps (1 Col) */}
            <ScrollReveal delay={0.1} className="md:col-span-1 lg:col-span-1 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[1]} />
            </ScrollReveal>

            {/* ROW 2: AI Solutions (1 Col) */}
            <ScrollReveal delay={0.15} className="md:col-span-1 lg:col-span-1 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[2]} />
            </ScrollReveal>

            {/* ROW 2: SEO (2 Cols) */}
            <ScrollReveal delay={0.2} className="md:col-span-2 lg:col-span-2 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[3]} />
            </ScrollReveal>

            {/* ROW 3: Marketing (2 Cols) */}
            <ScrollReveal delay={0.25} className="md:col-span-2 lg:col-span-2 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[4]} />
            </ScrollReveal>

            {/* ROW 3: Design (1 Col) */}
            <ScrollReveal delay={0.3} className="md:col-span-1 lg:col-span-1 flex flex-col h-full">
              <BentoCard service={DIGITAL_SERVICES_DATA[5]} />
            </ScrollReveal>

          </div>
        </div>
      </div>
    </section>
  );
}
