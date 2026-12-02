'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS, Achievement } from '@/lib/data';
import { TechLogo } from '@/components/ui/TechLogo';

export function Achievements() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(ACHIEVEMENTS.map(() => 0));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const current = vh - rect.top;
      const progress = Math.min(1, Math.max(0, current / total));
      setScrollProgress(progress);
      if (rect.top < vh * 0.85 && !hasAnimated) {
        setHasAnimated(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasAnimated]);

  // Count up animation over 1.4s with easeOutQuart
  useEffect(() => {
    if (!hasAnimated) return;

    const startTime = performance.now();
    const duration = 1400;

    const animateCounts = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 4);

      setCounts(ACHIEVEMENTS.map((item) => Math.round(item.metricNumber * ease)));

      if (t < 1) {
        requestAnimationFrame(animateCounts);
      }
    };

    requestAnimationFrame(animateCounts);
  }, [hasAnimated]);

  const topRow = ACHIEVEMENTS.slice(0, 3);
  const bottomRow = ACHIEVEMENTS.slice(3, 6);

  // Opposite-direction scroll-linked horizontal motion:
  // Row 1: Right -> Left (+3% to -3%)
  // Row 2: Left -> Right (-3% to +3%)
  const row1Translate = 3 - scrollProgress * 6;
  const row2Translate = -3 + scrollProgress * 6;

  const renderCard = (card: Achievement, globalIdx: number) => (
    <div
      key={card.index}
      className="relative flex-shrink-0 bg-white rounded-[24px] p-5 md:p-6 flex flex-col justify-between shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300"
      style={{
        width: 'clamp(280px, 28vw, 400px)',
        minHeight: '205px',
      }}
    >
      {/* Top: Logo Tile with Soft Brand Glow + Index */}
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-[54px] h-[54px] rounded-2xl flex items-center justify-center p-2.5 relative shadow-inner"
          style={{
            backgroundColor: '#f8f8f8',
            boxShadow: `0 8px 24px -6px ${card.brandColor}33`,
          }}
        >
          <TechLogo name={card.platform} size={32} />
        </div>
        <span className="font-mono text-xs font-semibold text-[#77756f]">
          {card.index}
        </span>
      </div>

      {/* Bottom Row: Label/Caption (Left) and Huge Animated Number (Right) */}
      <div className="flex items-end justify-between mt-auto gap-3">
        <div className="min-w-0 flex-1">
          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[#0d0d0d] block truncate">
            {card.label}
          </span>
          <span className="text-xs font-mono text-[#77756f] block truncate">
            {card.caption}
          </span>
          <p className="text-[11px] text-[#3a3a3a] mt-1 leading-snug line-clamp-2">
            {card.detail}
          </p>
        </div>

        {/* Huge Animated Number */}
        <div className="text-right flex-shrink-0">
          <span className="text-4xl md:text-5xl font-black tracking-tight text-[#0d0d0d] font-sans">
            {card.metricNumber === 74 ? (counts[globalIdx] / 10).toFixed(1) : counts[globalIdx]}
          </span>
          <span className="text-base md:text-lg font-bold font-mono text-[#77756f]">
            {card.metricSuffix}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Header with Title and Thin Progress Bar */}
      <div className="section-container w-full mb-10 rv">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-3">
          <div>
            <h2 className="heading-xl">
              Achievements &amp; <span className="heading-serif-accent">metrics.</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-[#77756f] uppercase tracking-wider">
            Grounded exclusively in résumé data
          </p>
        </div>

        {/* Thin Progress Bar */}
        <div className="w-full h-[2px] bg-black/10 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-[#0d0d0d] transition-all duration-75 origin-left"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>

      {/* Two Opposite-Direction Rows (3 cards above, 3 cards below — zero clipping) */}
      <div className="w-full flex flex-col gap-6 py-2">
        {/* Row 1: Right -> Left */}
        <div
          className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-5 px-[var(--gutter)] transition-transform duration-100 ease-out"
          style={{
            transform: `translateX(${row1Translate}%)`,
          }}
        >
          {topRow.map((card, i) => renderCard(card, i))}
        </div>

        {/* Row 2: Left -> Right (opposite direction) */}
        <div
          className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-5 px-[var(--gutter)] transition-transform duration-100 ease-out"
          style={{
            transform: `translateX(${row2Translate}%)`,
          }}
        >
          {bottomRow.map((card, i) => renderCard(card, i + 3))}
        </div>
      </div>

      {/* Footer Note */}
      <div className="section-container w-full flex justify-end items-center font-mono text-[10px] text-[#77756f] uppercase mt-8">
        <span>and counting →</span>
      </div>
    </section>
  );
}
