'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TIMELINE } from '@/lib/data';

export function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.8;
      const total = rect.height + windowHeight * 0.4;
      const current = start - rect.top;
      const progress = Math.min(1, Math.max(0, current / total));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      <div className="section-container">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-12 rv">
          <h2 className="heading-xl">
            Education &amp; <span className="heading-serif-accent">journey.</span>
          </h2>
        </div>

        {/* Alternating Center-Spine Timeline (Desktop: Left/Right; Mobile: Single Column) */}
        <div className="relative pl-8 md:pl-0 max-w-5xl mx-auto">
          {/* Background Timeline Spine Rail */}
          <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-black/10" />

          {/* Dynamic Drawing Spine (Solid Ink) */}
          <div
            className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-4 w-[2px] bg-[#0d0d0d] origin-top transition-all duration-100 ease-out"
            style={{
              height: 'calc(100% - 32px)',
              transform: `scaleY(${scrollProgress})`,
            }}
          />

          <div className="space-y-10">
            {TIMELINE.map((item, idx) => {
              const stopProgress = (idx + 0.5) / TIMELINE.length;
              const isReached = scrollProgress >= stopProgress;
              const isLeft = idx % 2 === 0;

              const cardContent = item.isSpecial ? (
                <div className="border-2 border-dashed border-black/20 hover:border-black rounded-[24px] p-5 md:p-6 bg-white/40 hover:bg-white transition-all duration-300 text-left">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs font-bold text-[#0d0d0d]">
                      {item.year}
                    </span>
                    <span className="w-4 h-[1px] bg-black/20" />
                    <span className="font-mono text-xs text-[#77756f] uppercase">
                      Next Horizon
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-[#0d0d0d]">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#77756f] mt-1">
                    {item.place}
                  </p>
                  <p className="text-sm text-[#3a3a3a] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ) : (
                <div
                  className={`card-base p-5 md:p-6 transition-all duration-300 text-left ${
                    isReached ? 'bg-white shadow-md' : 'bg-white/70'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs font-bold text-[#77756f]">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-[#0d0d0d]">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#77756f] mt-1">
                    {item.place}
                  </p>
                  <p className="text-sm text-[#3a3a3a] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );

              return (
                <div
                  key={idx}
                  className="relative md:grid md:grid-cols-2 md:gap-12 items-start rv"
                  style={{ '--i': idx } as React.CSSProperties}
                >
                  {/* Timeline Stop Node */}
                  <div
                    className={`absolute -left-[30px] md:left-1/2 md:-translate-x-1/2 top-6 w-5 h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center z-10 ${
                      isReached
                        ? 'border-[#0d0d0d] bg-[#0d0d0d] shadow-sm scale-110'
                        : 'border-black/20 bg-[#f4f2ee]'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isReached ? 'bg-white' : 'bg-transparent'
                      }`}
                    />
                  </div>

                  {/* Left Column Slot */}
                  <div className={isLeft ? 'md:pr-4' : 'hidden md:block'}>
                    {isLeft ? cardContent : null}
                  </div>

                  {/* Right Column Slot */}
                  <div className={!isLeft ? 'md:pl-4' : 'hidden md:block'}>
                    {!isLeft ? cardContent : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
