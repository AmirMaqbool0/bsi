'use client';

import React from 'react';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

const steps = [
  {
    num: '01',
    tag: 'WEEKS 01–02',
    title: 'Discover',
    description:
      'We run an exhaustive technical audit across your stack, define schema contracts, lock latency constraints, and establish clear release criteria. Zero vague promises.',
  },
  {
    num: '02',
    tag: 'WEEKS 03–06',
    title: 'Design',
    description:
      'Tokenized design primitives, component blueprints, CI/CD harnesses, and initial data layer migrations built in parallel. You review live preview builds weekly.',
  },
  {
    num: '03',
    tag: 'WEEKS 07–10',
    title: 'Build',
    description:
      'Production engineering of all critical flows, model inference pipelines, automated testing coverage, and telemetry hooks for real-time observability.',
  },
  {
    num: '04',
    tag: 'WEEKS 11–12+',
    title: 'Scale',
    description:
      'Stress testing, security review, edge-caching warmup, and zero-downtime cutover. Our engineers stay embedded post-launch to monitor fleet health and iterate.',
  },
];

export function StickyProcess() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-36 bg-[#F4F8FD] border-b border-[rgba(16,38,72,0.08)] overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(70% 60% at -5% 30%, rgba(163,201,242,.42), transparent 55%),
          radial-gradient(60% 50% at 105% 70%, rgba(178,214,245,.38), transparent 50%)
        `,
      }}
      aria-label="Engineering Process"
    >
      <div className="site-container relative z-10">
        {/* 4/8 Sticky Split Grid (Stacks flat below 1080px) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Sticky at top:120px */}
          <div className="lg:col-span-4 lg:sticky lg:top-[120px]">
            <p className="font-mono text-[12px] font-600 uppercase tracking-[0.16em] text-[#1E6FB8] mb-3">
              Process
            </p>
            <h2 className="text-section-h2 text-[#0A1424]">
              From idea to a system that holds.
            </h2>
            <p className="mt-5 text-body-lg text-[#4A5A6E] leading-relaxed">
              We replace speculative roadmaps with verified milestones. Every phase delivers working, instrumented software directly to your environment.
            </p>

            <div className="mt-8 pt-6 border-t border-[rgba(16,38,72,0.12)] hidden lg:block">
              <div className="flex items-center gap-2 text-[13px] font-mono text-[#5A6B80]">
                <span className="w-2 h-2 rounded-full bg-[#1E5FA8]" />
                Sprint cadence: Weekly live staging builds
              </div>
            </div>
          </div>

          {/* Right Column (8 cols): 4 stacked cards matching screenshot */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {steps.map((step, idx) => (
              <ScrollReveal
                key={step.num}
                delay={0.08}
                staggerIndex={idx}
                className="relative overflow-hidden rounded-[20px] bg-white border border-[rgba(16,38,72,0.10)] p-8 sm:p-10 shadow-[0_2px_8px_rgba(16,38,72,0.04),0_14px_28px_-18px_rgba(16,38,72,0.09)] transition-all duration-300 hover:border-[#1E5FA8]/40 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Huge Faint Ghosted Numeral in Background (01, 02, 03, 04) */}
                <span
                  className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 font-display font-700 text-[120px] sm:text-[150px] leading-none text-[#123F73]/[0.04] select-none"
                  aria-hidden="true"
                >
                  {step.num}
                </span>

                <div className="relative z-10">
                  {/* Step Tag */}
                  <span className="inline-block font-mono text-[11px] font-600 tracking-[0.14em] uppercase text-[#1E6FB8] bg-[#EBF3FB] border border-[rgba(30,95,168,0.20)] px-3 py-1 rounded-full shadow-2xs mb-4">
                    {step.tag}
                  </span>

                  {/* Step Title: Discover, Design, Build, Scale */}
                  <h3 className="text-card-title text-[#0A1424] font-600 mb-3 text-[22px] sm:text-[24px]">
                    {step.title}
                  </h3>

                  {/* Paragraph */}
                  <p className="font-body text-[15.5px] text-[#4A5A6E] leading-relaxed max-w-[56ch]">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
