'use client';

import React, { useEffect, useRef } from 'react';
import { PROFILE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const hasRestartedOnUnmuteRef = useRef(false);
  const isHeroVisibleRef = useRef(true);

  const unmuteAndPlay = (video: HTMLVideoElement, restartIfFirst = false) => {
    if (restartIfFirst && !hasRestartedOnUnmuteRef.current) {
      video.currentTime = 0;
      hasRestartedOnUnmuteRef.current = true;
    }
    video.muted = false;
    video.volume = 1;
    const p = video.play();
    if (p !== undefined) {
      return p
        .then(() => true)
        .catch(() => {
          video.muted = true;
          video.play().catch(() => {});
          return false;
        });
    }
    return Promise.resolve(true);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = false;
    video.muted = false;
    video.volume = 1;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', unlockSound, true);
      window.removeEventListener('pointerup', unlockSound, true);
      window.removeEventListener('click', unlockSound, true);
      window.removeEventListener('keydown', unlockSound, true);
      window.removeEventListener('touchstart', unlockSound, true);
      window.removeEventListener('touchend', unlockSound, true);
    };

    const unlockSound = () => {
      if (!video || !isHeroVisibleRef.current) return;
      if (video.muted || video.paused) {
        unmuteAndPlay(video, true).then((ok) => {
          if (ok) removeUnlockListeners();
        });
      } else {
        removeUnlockListeners();
      }
    };

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
        window.addEventListener('pointerdown', unlockSound, { capture: true });
        window.addEventListener('pointerup', unlockSound, { capture: true });
        window.addEventListener('click', unlockSound, { capture: true });
        window.addEventListener('keydown', unlockSound, { capture: true });
        window.addEventListener('touchstart', unlockSound, { capture: true });
        window.addEventListener('touchend', unlockSound, { capture: true });
      });
    }

    return () => {
      removeUnlockListeners();
    };
  }, []);

  // IntersectionObserver: stop/mute when scrolling away from Home, resume with voice when returning to Home
  useEffect(() => {
    const heroEl = heroRef.current;
    const video = videoRef.current;
    if (!heroEl || !video) return;

    let wasVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isNowVisible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        if (isNowVisible === wasVisible) return;
        wasVisible = isNowVisible;

        if (isNowVisible) {
          isHeroVisibleRef.current = true;
          unmuteAndPlay(video, false);
        } else {
          isHeroVisibleRef.current = false;
          video.muted = true;
          video.pause();
        }
      },
      { threshold: [0.35] }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[100svh] min-h-[640px] flex flex-col justify-end pt-20 md:pt-14 pb-6 md:pb-8 overflow-hidden select-none"
    >
      <style>{`
        @keyframes heroNameDraw {
          0% {
            clip-path: inset(0 100% 0 0);
            opacity: 0;
          }
          15% {
            opacity: 0.08;
          }
          100% {
            clip-path: inset(0 0% 0 0);
            opacity: 0.07;
          }
        }
        .hero-name-draw {
          animation: heroNameDraw 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Giant Soft-Filled First Name (higher up behind shoulders, drawn left-to-right) */}
      <div
        aria-hidden="true"
        className="absolute top-[36%] md:top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0"
      >
        <span
          className="hero-name-draw inline-block text-[22vw] font-black tracking-tighter leading-none text-[#0d0d0d]"
          style={{
            letterSpacing: '-0.06em',
          }}
        >
          {PROFILE.firstName}
        </span>
      </div>

      {/* Center Video Display (original background matched to #efefef, invisible edge feather) */}
      <div className="relative mx-auto flex items-end justify-center flex-1 min-h-0 w-full max-w-[1040px] px-4 md:mb-[-115px]">
        <div
          className="relative h-[48svh] sm:h-[54svh] md:h-[88svh] w-auto max-w-full flex items-end justify-center overflow-hidden"
          style={{
            aspectRatio: '576 / 1024',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 94%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 94%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            playsInline
            preload="auto"
            aria-label="Vignesh personal introduction video"
            className="relative z-10 w-full h-full object-contain pointer-events-none"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Bottom Hero Info & CTAs (positioned higher beside lower legs on desktop) */}
      <div className="relative z-20 max-w-[1320px] mx-auto w-full px-[var(--gutter)] pb-2 md:pb-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.02]">
            <span className="block">Java Full Stack</span>
            <span className="block heading-serif-accent text-3xl md:text-5xl">
              Developer.
            </span>
          </h1>
          <p className="text-xs md:text-sm text-[#77756f] mt-1 font-mono">
            Spring Boot · React.js · MySQL · REST APIs · Hosur & Bengaluru
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#work');
            }}
            className="btn-pill-primary text-sm shadow-sm"
          >
            Explore work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#contact');
            }}
            className="btn-pill-secondary text-sm"
          >
            Let&apos;s talk
          </a>
          <a
            href={PROFILE.resumePath}
            download="Vignesh_S_Resume.pdf"
            className="btn-pill-primary text-sm shadow-sm group"
          >
            <span>Résumé</span>
            <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
