'use client';

import React, { useState } from 'react';
import { PROFILE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const line1 = "Let's build";
  const line2 = "something ";
  const line3 = "together.";

  return (
    <section id="contact" className="section-padding bg-white border-t border-black/10 relative overflow-hidden">
      <div className="section-container">
        
        {/* Top Header */}
        <div className="flex flex-col items-start mb-12 rv">
          
          {/* Hopping Letters Title */}
          <h2 className="heading-xl select-none">
            <span className="block">
              {line1.split('').map((char, i) => (
                <span
                  key={i}
                  className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                  style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
            <span className="block">
              {line2.split('').map((char, i) => (
                <span
                  key={i}
                  className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                  style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <span className="heading-serif-accent inline-block">
                {line3.split('').map((char, i) => (
                  <span
                    key={i}
                    className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                    style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            </span>
          </h2>
        </div>

        {/* Contact Links & Circular Spinning Badge */}
        <div
          className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-center my-12 rv"
          style={{ '--i': 1 } as React.CSSProperties}
        >
          
          <div className="space-y-8">
            {/* Email with Copy Chip */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight underline hover:text-[#3a3a3a] transition-colors break-all"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="btn-pill-secondary text-xs h-9 self-start sm:self-auto"
              >
                <span aria-live="polite">
                  {copied ? 'Copied ✓' : 'Copy'}
                </span>
              </button>
            </div>

            {/* Direct Channels */}
            <div className="flex flex-wrap items-center gap-6 text-sm font-mono text-[#3a3a3a] pt-4 border-t border-black/5">
              <a
                href={PROFILE.phoneHref}
                className="hover:text-black underline underline-offset-4"
              >
                Phone: {PROFILE.phone}
              </a>
              <span className="text-[#a9a6a0]">•</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black underline underline-offset-4"
              >
                GitHub [Erormaker] ↗
              </a>
              <span className="text-[#a9a6a0]">•</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black underline underline-offset-4"
              >
                LinkedIn [vignesh047] ↗
              </a>
              <span className="text-[#a9a6a0]">•</span>
              <span className="text-[#77756f]">
                {PROFILE.location} ({PROFILE.openTo})
              </span>
            </div>
          </div>

          {/* Circular Rotating "Say Hello" Badge */}
          <div className="relative w-36 h-36 flex items-center justify-center mx-auto lg:mx-0 select-none">
            <svg
              className="w-full h-full animate-[spin_12s_linear_infinite]"
              viewBox="0 0 120 120"
            >
              <path
                id="circlePath"
                d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                fill="none"
              />
              <text className="font-mono text-[9px] uppercase tracking-[0.2em] fill-[#0d0d0d]">
                <textPath href="#circlePath" startOffset="0%">
                  • SAY HELLO • GET IN TOUCH • DISCUSS ROLES
                </textPath>
              </text>
            </svg>
            <div className="absolute w-12 h-12 rounded-full bg-[#0d0d0d] text-[#f4f2ee] flex items-center justify-center font-mono text-sm font-bold shadow-md">
              VS
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#77756f]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Built with Next.js 15 &amp; React 19</span>
            <button
              type="button"
              onClick={() => scrollToTarget('#hero')}
              className="hover:text-black transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </footer>

      </div>
    </section>
  );
}
