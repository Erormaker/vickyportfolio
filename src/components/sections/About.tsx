'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PROFILE } from '@/lib/data';

export function About() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const lastMouseX = useRef(0);
  const velocity = useRef(0);

  // Pendulum swing reaction with spring damping
  useEffect(() => {
    let animId: number;
    let currentAngle = 0;
    let targetAngle = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - lastMouseX.current;
      lastMouseX.current = e.clientX;
      velocity.current = deltaX * 0.15;
      targetAngle = Math.max(-14, Math.min(14, deltaX * 0.4));
    };

    const updateSwing = () => {
      // Spring physics
      velocity.current += (targetAngle - currentAngle) * 0.08;
      velocity.current *= 0.88; // damping
      currentAngle += velocity.current;
      
      // Decay target back towards gentle idle oscillation
      targetAngle *= 0.95;
      const idleSway = Math.sin(Date.now() * 0.002) * 1.5;
      setSwingAngle(currentAngle + idleSway);

      animId = requestAnimationFrame(updateSwing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(updateSwing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <section id="about" className="py-6 md:py-10 relative overflow-hidden">
      <div className="section-container">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-4 rv">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            About the <span className="heading-serif-accent">engineer.</span>
          </h2>
        </div>

        {/* 3-Column Grid: minmax(0,1fr) 240px minmax(0,1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] gap-4 items-stretch">
          
          {/* Left Column: Bio + Summary + Buttons */}
          <div
            className="card-base p-4 md:p-5 flex flex-col justify-between rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[10px] text-[#77756f] uppercase tracking-wider block mb-2">
                Overview
              </span>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-2.5">
                Hi, I&apos;m {PROFILE.name}.
              </h3>
              <p className="text-[#3a3a3a] text-xs md:text-[13px] leading-relaxed mb-3">
                {PROFILE.resumeSummary}
              </p>
              <p className="text-[#77756f] text-[11px] font-mono leading-snug border-t border-black/5 pt-2.5">
                ✦ Trained extensively across 8 months on production workflows at {PROFILE.trainingInstitute}.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-black/5">
              <a
                href={PROFILE.resumePath}
                download="Vignesh_S_Resume.pdf"
                className="btn-pill-primary text-xs py-2 px-4"
              >
                Download Résumé ↓
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary text-xs py-2 px-4"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary text-xs py-2 px-4"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Centre Column: Hanging Lanyard ID Card */}
          <div
            className="flex flex-col items-center justify-start relative pt-1 select-none rv"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            {/* Lanyard Strap: 26x38px with scrolling text */}
            <div className="relative w-[26px] h-[38px] bg-[#1a1a1a] rounded-t-sm overflow-hidden flex items-center justify-center shadow-md">
              <div className="absolute whitespace-nowrap text-[7px] font-mono font-bold text-white/70 rotate-90 tracking-widest animate-marquee">
                VIGNESH S • FULL STACK
              </div>
            </div>

            {/* Metal Clip */}
            <div className="w-8 h-3 bg-gradient-to-b from-[#bbb] via-[#eee] to-[#999] rounded-b-sm border-t border-[#666] shadow-sm -mt-0.5 z-10" />

            {/* Pendulum Swing Wrapper */}
            <div
              ref={cardRef}
              style={{
                transform: `rotate(${swingAngle}deg)`,
                transformOrigin: 'top center',
                transition: 'transform 0.1s ease-out',
                perspective: '1000px',
              }}
              tabIndex={0}
              role="button"
              aria-label="Interactive ID Card. Press Enter to flip."
              onKeyDown={handleKeyDown}
              onClick={() => setIsFlipped(!isFlipped)}
              className="relative cursor-pointer group outline-none mt-1"
            >
              {/* Flipping 3D Container (220 x 295 px) */}
              <div
                className="relative w-[220px] h-[295px] rounded-[18px] shadow-[0_14px_34px_rgba(0,0,0,0.12)] transition-transform duration-700 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* FRONT FACE */}
                <div
                  className="absolute inset-0 bg-white rounded-[18px] p-3 flex flex-col justify-between border border-black/10 overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  {/* Top Black Header Band */}
                  <div className="-mx-3 -mt-3 bg-[#0d0d0d] text-[#f4f2ee] px-3 py-1.5 flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-widest font-semibold">
                      DEVELOPER ID
                    </span>
                    <span className="font-mono text-[8px] text-[#a9a6a0]">
                      SEC-2026
                    </span>
                  </div>

                  {/* Centred Portrait in 84x102 frame */}
                  <div className="mx-auto my-auto relative flex flex-col items-center">
                    <div className="relative w-[84px] h-[102px] rounded-lg overflow-hidden p-[2px] bg-gradient-to-br from-neutral-200 via-neutral-400 to-neutral-700 shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <div className="relative w-full h-full rounded-[6px] overflow-hidden bg-neutral-100">
                        <Image
                          src={PROFILE.photoPath}
                          alt={PROFILE.name}
                          fill
                          sizes="84px"
                          className="object-cover"
                          priority
                          unoptimized
                        />
                      </div>
                    </div>

                    <div className="text-center mt-1">
                      <h4 className="font-bold text-xs tracking-tight text-[#0d0d0d]">
                        {PROFILE.name}
                      </h4>
                      <p className="font-mono text-[8px] text-[#77756f]">
                        {PROFILE.role}
                      </p>
                    </div>
                  </div>

                  {/* Card Fields: ID No, Dept, Valid till */}
                  <div className="space-y-1 font-mono text-[10px] border-t border-black/5 pt-2 text-[#3a3a3a]">
                    <div className="flex justify-between">
                      <span className="text-[#77756f]">ID NO.</span>
                      <span className="font-semibold">VS-936336</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#77756f]">DEPT.</span>
                      <span className="font-semibold">{PROFILE.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#77756f]">VALID TILL</span>
                      <span className="font-semibold">{PROFILE.gradYear}</span>
                    </div>
                  </div>

                  {/* Bottom: Barcode + Hologram in grays */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/5">
                    {/* Stylized CSS Barcode */}
                    <div className="flex items-center gap-[2px] h-5 opacity-70">
                      {[4, 2, 6, 1, 3, 5, 2, 4, 1, 3, 6, 2, 4, 3, 1, 5, 2].map((w, i) => (
                        <div key={i} className="h-full bg-black" style={{ width: `${w}px` }} />
                      ))}
                    </div>

                    {/* Holographic Sticker */}
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-neutral-300 via-neutral-100 to-neutral-400 border border-neutral-300 flex items-center justify-center shadow-inner">
                      <span className="text-[7px] font-mono font-bold text-neutral-600">VER</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="absolute inset-0 bg-[#0d0d0d] text-[#f4f2ee] rounded-[24px] p-6 flex flex-col justify-between border border-black/40 overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-[#a9a6a0] uppercase block mb-3">
                      What I Am
                    </span>
                    <ul className="space-y-1.5 text-[11px] font-mono text-neutral-300 leading-snug">
                      <li>• {PROFILE.role} (Spring Boot + React)</li>
                      <li>• {PROFILE.degree} (CGPA {PROFILE.cgpa})</li>
                      <li>• 7 Developed Full-Stack Projects</li>
                      <li>• REST API, Spring Data JPA, JDBC &amp; MVC Architecture</li>
                      <li>• Socket.IO, API Fetching &amp; Frontend–Backend Connectivity</li>
                      <li>• Docker Containerization &amp; Cloud Deploying</li>
                    </ul>
                  </div>

                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <div className="flex justify-between items-baseline font-mono text-[9px] text-neutral-400">
                      <span>SIGNATURE</span>
                      <span className="italic font-serif text-sm text-neutral-200">Vignesh S</span>
                    </div>
                    <p className="font-mono text-[9px] text-[#a9a6a0] leading-tight">
                      If found, say hello · <span className="text-white underline">{PROFILE.email}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Flip Hint */}
              <p className="text-center font-mono text-[10px] text-[#77756f] mt-3">
                [ Click or tap to flip card ]
              </p>
            </div>
          </div>

          {/* Right Column: Quick Facts + Quote */}
          <div
            className="card-base p-4 md:p-5 flex flex-col justify-between rv"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            <div>
              <span className="font-mono text-[10px] text-[#77756f] uppercase tracking-wider block mb-2">
                Quick Facts
              </span>
              <div className="space-y-2.5 text-xs md:text-[13px] divide-y divide-black/5">
                <div className="pt-1">
                  <span className="text-[10px] font-mono text-[#77756f] block">Location</span>
                  <span className="font-medium text-[#0d0d0d]">{PROFILE.location}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-[#77756f] block">Education</span>
                  <span className="font-medium text-[#0d0d0d]">{PROFILE.degree}</span>
                  <span className="text-[10px] text-[#77756f] block font-mono">Mahendra Engineering College (CGPA {PROFILE.cgpa})</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-[#77756f] block">Seeking Role</span>
                  <span className="font-medium text-[#0d0d0d]">Junior Java Developer (Bengaluru)</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-[#77756f] block">Direct Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="font-medium text-[#0d0d0d] underline hover:text-[#3a3a3a]">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Verbatim Paraphrased Quote */}
            <div className="mt-4 pt-3 border-t border-black/5">
              <blockquote className="font-serif italic text-sm md:text-base text-[#3a3a3a] leading-snug">
                &ldquo;Building complete web applications end to end with REST APIs, secure JWT auth, and responsive interfaces.&rdquo;
              </blockquote>
              <span className="font-mono text-[9px] text-[#77756f] mt-1.5 block uppercase tracking-wider">
                — Résumé Core Statement
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
