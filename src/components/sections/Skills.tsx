'use client';

import React, { useState } from 'react';
import { SKILLS, Skill } from '@/lib/data';
import { TechLogo } from '@/components/ui/TechLogo';

const FAMILIES = ['All', 'Languages', 'Backend', 'Frontend', 'Databases', 'Tools', 'Concepts'] as const;

const FAMILY_SWATCH: Record<string, string> = {
  All: '#0d0d0d',
  Languages: '#1f2430',
  Backend: '#7d7770',
  Frontend: '#9a938a',
  Databases: '#c9c1b6',
  Tools: '#d8d2c8',
  Concepts: '#eae6de',
};

const ROW_THEMES = [
  { bg: 'bg-[#1f2430]', text: 'text-[#f4f2ee]', sub: 'text-white/60', dot: 'bg-white/30' },
  { bg: 'bg-[#7d7770]', text: 'text-white', sub: 'text-white/75', dot: 'bg-white/35' },
  { bg: 'bg-[#c9c1b6]', text: 'text-[#0d0d0d]', sub: 'text-[#3a3a3a]', dot: 'bg-black/20' },
  { bg: 'bg-[#eae6de]', text: 'text-[#0d0d0d]', sub: 'text-[#77756f]', dot: 'bg-black/15' },
];

export function Skills() {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<Skill>(SKILLS[0]);

  const filteredSkills = SKILLS;

  return (
    <section id="skills" className="py-6 md:py-10 relative">
      <div className="section-container">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-4 rv">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            The periodic table of my <span className="heading-serif-accent">stack.</span>
          </h2>
        </div>

        {/* Filter Chips */}
        <div
          className="flex flex-wrap gap-1.5 mb-5 rv"
          style={{ '--i': 1 } as React.CSSProperties}
          role="tablist"
          aria-label="Skill families"
        >
          {FAMILIES.map((fam) => {
            const isActive = selectedFamily === fam;
            return (
              <button
                key={fam}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFamily(fam)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0d0d0d] text-[#f4f2ee] shadow-sm'
                    : 'bg-white/80 hover:bg-white text-[#77756f] hover:text-[#0d0d0d] border border-black/5'
                }`}
              >
                {fam !== 'All' && (
                  <span
                    className="w-2 h-2 rounded-[2px] inline-block"
                    style={{ backgroundColor: FAMILY_SWATCH[fam] || '#0d0d0d' }}
                  />
                )}
                <span>{fam}</span>
              </button>
            );
          })}
        </div>

        {/* Main Layout: Periodic Grid (left) + Sticky Inspector (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-start">
          
          {/* Periodic Table Grid: 8 columns on both desktop and mobile */}
          <div
            className="grid grid-cols-8 gap-1 sm:gap-2 rv"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            {filteredSkills.map((skill, idx) => {
              const isMatch = selectedFamily === 'All' || skill.family === selectedFamily;
              const isInspected = hoveredSkill.atomicNumber === skill.atomicNumber;
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const delay = (row + col) * 40;
              const theme = ROW_THEMES[Math.min(row, ROW_THEMES.length - 1)];

              return (
                <button
                  key={skill.atomicNumber}
                  type="button"
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onFocus={() => setHoveredSkill(skill)}
                  onClick={() => setHoveredSkill(skill)}
                  style={{ animationDelay: `${delay}ms` }}
                  aria-label={`${skill.name} (${skill.family})`}
                  className={`relative aspect-square p-1 sm:p-2 rounded-lg sm:rounded-2xl flex flex-col justify-between text-left transition-all duration-300 border ${theme.bg} ${theme.text} ${
                    isInspected
                      ? 'ring-2 ring-[#0d0d0d] shadow-lg z-10 scale-105 border-transparent'
                      : 'hover:shadow-md hover:-translate-y-0.5 border-black/5'
                  } ${!isMatch ? 'opacity-25 grayscale' : 'opacity-100'}`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className={`font-mono text-[7px] sm:text-[9px] leading-none ${theme.sub}`}>
                      {String(skill.atomicNumber).padStart(2, '0')}
                    </span>
                    <span className={`hidden sm:inline text-[8px] font-mono truncate max-w-[40px] ${theme.sub}`}>
                      {skill.family.substring(0, 3)}
                    </span>
                  </div>

                  <div className="text-center my-auto w-full">
                    <span className="font-mono font-bold text-[11px] sm:text-base md:text-lg block tracking-tight leading-none">
                      {skill.symbol}
                    </span>
                    <span className={`text-[6.5px] sm:text-[10px] font-medium block truncate max-w-full sm:max-w-[64px] mx-auto mt-0.5 sm:mt-0 ${theme.sub}`}>
                      {skill.name}
                    </span>
                  </div>

                  <div className="hidden sm:flex w-full justify-center">
                    <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Inspector Panel (280px wide) */}
          <aside
            className="card-base p-5 lg:sticky lg:top-20 w-full flex flex-col justify-between min-h-0 rv"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            <div>
              <div className="flex items-center justify-between border-b border-black/5 pb-3 mb-4">
                <span className="font-mono text-xs text-[#77756f] uppercase tracking-wider">
                  Inspector
                </span>
                <span className="font-mono text-xs text-[#0d0d0d] font-bold">
                  No. {hoveredSkill.atomicNumber}
                </span>
              </div>

              {/* 110px Brand Logo / Concept Icon with Pop Animation */}
              <div className="w-[110px] h-[110px] mx-auto my-1 rounded-2xl bg-neutral-50 border border-black/5 flex items-center justify-center p-3 shadow-inner transition-transform duration-300 transform hover:scale-105">
                <TechLogo name={hoveredSkill.name} size={72} />
              </div>

              <div className="text-center mt-3">
                <h3 className="text-lg font-bold tracking-tight text-[#0d0d0d]">
                  {hoveredSkill.name}
                </h3>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-full font-mono text-[10px] bg-black/5 text-[#77756f]">
                  {hoveredSkill.family}
                </span>
                <p className="text-xs text-[#3a3a3a] mt-2 leading-relaxed">
                  {hoveredSkill.description}
                </p>
              </div>
            </div>

            {/* Related Projects */}
            <div className="mt-4 pt-3 border-t border-black/5">
              <span className="font-mono text-[10px] uppercase text-[#77756f] block mb-2">
                Applied In Projects
              </span>
              <div className="flex flex-wrap gap-1.5">
                {hoveredSkill.projects.map((proj) => (
                  <span
                    key={proj}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#0d0d0d] text-[#f4f2ee]"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}
