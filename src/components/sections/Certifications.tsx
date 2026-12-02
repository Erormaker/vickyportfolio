'use client';

import React from 'react';
import { CERTIFICATIONS } from '@/lib/data';

export function Certifications() {
  return (
    <section id="certifications" className="bg-white border-y border-black/10 py-20 md:py-28 relative">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 items-start">
          
          {/* Left: Sticky Heading + Count Line */}
          <div className="lg:sticky lg:top-28 rv">
            <h2 className="heading-xl mb-4">
              Always <span className="heading-serif-accent">learning.</span>
            </h2>
            <p className="font-mono text-xs text-[#77756f] uppercase tracking-wider">
              {CERTIFICATIONS.length} Certified Credential Listed
            </p>
          </div>

          {/* Right: Numbered List with Ink-Flood Hover Rows */}
          <div
            className="divide-y divide-black/10 border-y border-black/10 rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.index}
                href={cert.credentialUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col md:flex-row md:items-center justify-between py-8 px-6 transition-colors duration-300 overflow-hidden outline-none block"
              >
                {/* Ink Flood Layer (scaleX 0 -> 1 from left) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0d0d0d] origin-left scale-x-0 group-hover:scale-x-100 group-focus:scale-x-100 transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) -z-0"
                />

                {/* Content z-10 */}
                <div className="relative z-10 flex items-start md:items-center gap-6">
                  <span className="font-mono text-sm font-semibold text-[#77756f] group-hover:text-[#a9a6a0] group-focus:text-[#a9a6a0] transition-colors">
                    {cert.index}
                  </span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[#0d0d0d] group-hover:text-[#f4f2ee] group-focus:text-[#f4f2ee] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-[#77756f] group-hover:text-neutral-400 group-focus:text-neutral-400 transition-colors mt-1">
                      {cert.issuer} • {cert.period}
                    </p>
                  </div>
                </div>

                {/* Sliding ↗ Arrow */}
                <div className="relative z-10 mt-4 md:mt-0 flex items-center gap-2">
                  <span className="font-mono text-xs text-[#77756f] group-hover:text-neutral-300 group-focus:text-neutral-300 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0 group-focus:translate-x-0">
                    Verify Credential
                  </span>
                  <span className="w-8 h-8 rounded-full border border-black/10 group-hover:border-white/20 flex items-center justify-center font-mono text-sm text-[#0d0d0d] group-hover:text-[#f4f2ee] group-focus:text-[#f4f2ee] transition-colors">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
