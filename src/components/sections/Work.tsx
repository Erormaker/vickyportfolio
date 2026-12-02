'use client';

import React, { useState } from 'react';
import { PROJECTS, Project } from '@/lib/data';
import { TechLogo } from '@/components/ui/TechLogo';

export function Work() {
  const [activeProject, setActiveProject] = useState<string>(PROJECTS[0].id);

  return (
    <section id="work" className="section-padding relative">
      <div className="section-container">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-10 rv">
          <h2 className="heading-xl">
            Selected <span className="heading-serif-accent">work.</span>
          </h2>
        </div>

        {/* Accordion Container (Desktop: Horizontal Side-by-Side Flex; Mobile: Vertical) */}
        <div
          className="flex flex-col md:flex-row gap-3 min-h-[440px] md:h-[min(64svh,500px)] w-full rv"
          style={{ '--i': 1 } as React.CSSProperties}
        >
          {PROJECTS.map((project) => {
            const isOpen = activeProject === project.id;

            return (
              <div
                key={project.id}
                tabIndex={0}
                role="region"
                aria-label={`${project.title} project details`}
                onMouseEnter={() => setActiveProject(project.id)}
                onFocus={() => setActiveProject(project.id)}
                onClick={() => setActiveProject(project.id)}
                className={`card-base relative overflow-hidden transition-all duration-500 ease-out cursor-pointer outline-none ${
                  isOpen
                    ? 'md:flex-[8] bg-white shadow-xl'
                    : 'md:flex-[1] bg-white/60 hover:bg-white/90'
                }`}
              >
                {/* CLOSED SLIM SPINE (Desktop) */}
                {!isOpen && (
                  <div className="hidden md:flex flex-col justify-between items-center h-full py-8 px-2 select-none">
                    <span className="font-mono text-xs font-bold text-[#77756f]">
                      {project.index}
                    </span>

                    {/* Vertical Title */}
                    <div
                      className="whitespace-nowrap font-bold text-sm tracking-tight text-[#0d0d0d] -rotate-90 origin-center my-auto"
                      style={{ transformOrigin: 'center center' }}
                    >
                      {project.title}
                    </div>

                    {/* Rotatable + icon */}
                    <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center font-mono text-sm text-[#0d0d0d] group-hover:rotate-45 transition-transform duration-300">
                      +
                    </div>
                  </div>
                )}

                {/* MOBILE CLOSED HEADER (Mobile only) */}
                {!isOpen && (
                  <div className="md:hidden flex items-center justify-between p-5 select-none">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#77756f]">
                        {project.index}
                      </span>
                      <span className="font-bold text-base text-[#0d0d0d]">
                        {project.title}
                      </span>
                    </div>
                    <span className="font-mono text-lg text-[#0d0d0d]">+</span>
                  </div>
                )}

                {/* OPEN EXPANDED CONTENT */}
                {isOpen && (
                  <div className="h-full p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch h-full">
                      
                      {/* Left Side: Metadata & Feature Breakdown */}
                      <div className="flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-mono text-xs text-[#77756f]">
                              {project.index}
                            </span>
                            <span className="w-4 h-[1px] bg-black/20" />
                            <span className="font-mono text-xs tracking-wider uppercase text-[#77756f]">
                              {project.kicker}
                            </span>
                          </div>

                          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0d0d0d] mb-4">
                            {project.title}
                          </h3>

                          <p className="text-sm text-[#3a3a3a] leading-relaxed mb-6">
                            {project.description}
                          </p>

                          {/* 2-Column Feature List */}
                          <div className="mb-6">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[#77756f] block mb-2">
                              Core Architecture &amp; Capabilities
                            </span>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3a3a3a]">
                              {project.features.map((feat, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="text-[#0d0d0d] font-bold mt-0.5">•</span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Tech Chips + GitHub / Demo Action Links */}
                        <div className="border-t border-black/5 pt-4 mt-4">
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.tech.map((t) => (
                              <div
                                key={t}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/5 text-[#0d0d0d] text-[11px] font-mono"
                              >
                                <TechLogo name={t} size={14} />
                                <span>{t}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {project.liveDemo && (
                              <a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-pill-primary text-xs"
                              >
                                Live Demo ↗
                              </a>
                            )}
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-pill-secondary text-xs"
                              >
                                View on GitHub ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Side: Grayscale Illustrative Mini-UI */}
                      <div className="relative rounded-2xl bg-[#f4f2ee] p-4 flex flex-col justify-between border border-black/5 min-h-[260px] overflow-hidden">
                        <span className="absolute top-3 right-3 font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-black/10 text-[#77756f] tracking-wider z-10">
                          Illustrative UI
                        </span>

                        <div className="my-auto w-full">
                          {renderMiniUi(project.id)}
                        </div>

                        <div className="pt-2 border-t border-black/5 flex justify-between items-center text-[10px] font-mono text-[#77756f]">
                          <span>SECURE DEPLOYMENT</span>
                          <span>VERIFIED PERSISTENCE</span>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function renderMiniUi(id: string) {
  switch (id) {
    case 'quick-delivery':
      return (
        <div className="space-y-3 font-mono text-xs">
          <div className="bg-white p-3 rounded-xl border border-black/10 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-black/60 animate-pulse" />
              <span className="font-bold text-[11px]">LIVE TRACKING</span>
            </div>
            <span className="text-[10px] text-[#77756f]">ORDER #QD-4821</span>
          </div>

          <div className="bg-white/80 p-3 rounded-xl border border-black/5 space-y-2">
            <div className="flex justify-between text-[11px]">
              <span className="text-[#77756f]">Status:</span>
              <span className="font-bold">OUT FOR DELIVERY</span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-black rounded-full" />
            </div>
            <div className="flex justify-between text-[9px] text-[#77756f]">
              <span>Placed</span>
              <span>Kitchen</span>
              <span className="font-bold text-black">In Transit</span>
              <span>Delivered</span>
            </div>
          </div>
        </div>
      );
    case 'smartpay':
      return (
        <div className="space-y-3 font-mono text-xs">
          <div className="bg-white p-3 rounded-xl border border-black/10 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[9px] text-[#77756f] block">CURRENT WALLET BALANCE</span>
              <span className="text-xl font-bold tracking-tight">₹ 14,850.00</span>
            </div>
            <span className="text-[9px] bg-black text-white px-2 py-0.5 rounded-full font-sans">
              SHIELD ACTIVE
            </span>
          </div>

          <div className="bg-white/80 p-3 rounded-xl border border-black/5 space-y-1.5 text-[10px]">
            <div className="flex justify-between text-[#77756f]">
              <span>Fraud Detection Layer:</span>
              <span className="text-black font-semibold">VELOCITY OK</span>
            </div>
            <div className="flex justify-between text-[#77756f]">
              <span>ACID Transaction State:</span>
              <span className="text-black font-semibold">COMMITTED</span>
            </div>
          </div>
        </div>
      );
    case 'real-time-chat':
      return (
        <div className="space-y-2 font-mono text-xs">
          <div className="bg-white p-2.5 rounded-xl border border-black/10 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black" />
              <span className="text-[10px] font-bold">SOCKET CHANNEL #GENERAL</span>
            </div>
            <span className="text-[9px] text-[#77756f]">LATENCY 12ms</span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="bg-black text-white text-[10px] p-2 rounded-lg rounded-bl-none max-w-[80%]">
              Instant delivery test over Socket.IO connection.
            </div>
            <div className="bg-white text-black text-[10px] p-2 rounded-lg rounded-br-none max-w-[80%] ml-auto border border-black/10">
              Acknowledged. Zero page refresh required.
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="text-center font-mono py-4">
          <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center mx-auto mb-2 text-base font-bold">
            3D
          </div>
          <span className="text-xs font-bold block">INTERACTIVE CANVAS VIEWPORT</span>
          <span className="text-[10px] text-[#77756f]">Responsive 60 FPS Single Page Application</span>
        </div>
      );
  }
}
