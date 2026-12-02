'use client';

import React, { useEffect, useState } from 'react';
import { NAV, PROFILE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';
import { useScrollProgress } from '@/lib/hooks';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sectionIds = ['hero', ...NAV.map((n) => n.href.replace('#', ''))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock scroll on mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      {/* 2px Ink Scroll-Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#0d0d0d] z-50 origin-left pointer-events-none transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Main Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-[var(--gutter)] py-4 transition-all duration-300 pointer-events-none">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between">
          {/* Left: Initials + Full Name */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              aria-label="Home"
              className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 hover:rotate-[360deg] ${
                scrolled
                  ? 'bg-[#0d0d0d] text-[#f4f2ee] shadow-sm'
                  : 'bg-transparent text-[#0d0d0d] border border-[#0d0d0d]'
              }`}
            >
              VS
            </a>
            <span
              className={`font-medium text-sm tracking-tight transition-opacity duration-300 ${
                scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {PROFILE.name}
            </span>
          </div>

          {/* Desktop Nav Pill */}
          <nav
            aria-label="Primary"
            className={`hidden md:flex items-center gap-1 p-1.5 rounded-full transition-all duration-300 pointer-events-auto ${
              scrolled
                ? 'bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-black/5'
                : 'bg-white/40 backdrop-blur-sm border border-black/5'
            }`}
          >
            {NAV.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={isActive ? { color: '#ffffff' } : undefined}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 z-10 ${
                    isActive ? 'text-white' : 'text-[#3a3a3a] hover:text-[#0d0d0d]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-[#0d0d0d] rounded-full -z-10 transition-all duration-300" />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="md:hidden pointer-events-auto px-4 py-2 rounded-full text-xs font-mono font-medium tracking-wider uppercase bg-[#0d0d0d] text-[#f4f2ee] shadow-sm"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#f4f2ee] flex flex-col justify-between p-8 transition-all duration-500 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          clipPath: mobileMenuOpen ? 'circle(150% at top right)' : 'circle(0% at top right)',
          transition: 'clip-path 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-full bg-[#0d0d0d] text-[#f4f2ee] flex items-center justify-center font-mono text-xs font-bold">
            VS
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="px-4 py-2 rounded-full text-xs font-mono font-medium uppercase border border-[#0d0d0d]"
          >
            Close [Esc]
          </button>
        </div>

        <nav className="flex flex-col gap-4 my-auto">
          {NAV.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="group flex items-baseline gap-4 py-2 border-b border-black/5"
            >
              <span className="font-mono text-xs text-[#77756f]">0{idx + 1}</span>
              <span className="text-3xl font-bold tracking-tight text-[#0d0d0d] group-hover:translate-x-2 transition-transform">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="pt-6 border-t border-black/10 flex justify-between text-xs font-mono text-[#77756f]">
          <span>{PROFILE.email}</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </>
  );
}
