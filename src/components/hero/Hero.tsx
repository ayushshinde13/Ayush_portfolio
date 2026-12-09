'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Sparkles, Terminal, Code2, Layers, FileDown, Eye } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AnimatedTagline } from './AnimatedTagline';
import { ProtectorOrbit } from './ProtectorOrbit';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';
import { useLenis } from '@/providers/lenis-provider';
import { useResume } from '@/context/ResumeContext';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useLenis();
  const { openResume } = useResume();

  // Interactive mouse parallax on background
  useEffect(() => {
    if (prefersReducedMotion) return;
    const heroEl = containerRef.current;
    if (!heroEl) return;

    const xSetter = gsap.quickTo('.hero-bg-interactive', 'x', { duration: 0.6, ease: 'power2.out' });
    const ySetter = gsap.quickTo('.hero-bg-interactive', 'y', { duration: 0.6, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      const rect = heroEl.getBoundingClientRect();
      const xPercent = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const yPercent = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      xSetter(xPercent * -20);
      ySetter(yPercent * -16);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  useGsapContext(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Stagger badge
      tl.fromTo(
        '.hero-pill',
        { y: 20, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.2 }
      );

      // Stagger words in the title
      tl.fromTo(
        '.hero-word',
        { y: 60, opacity: 0, rotateX: 30 },
        { y: 0, opacity: 1, rotateX: 0, stagger: 0.08, duration: 0.9 },
        '-=0.4'
      );

      // Advanced kinetic subtitle token reveal with spring & blur-to-focus
      tl.fromTo(
        '.subtitle-token',
        { y: 22, opacity: 0, filter: 'blur(6px)', scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: 'back.out(1.5)',
        },
        '-=0.45'
      );

      // CTAs reveal
      tl.fromTo(
        '.hero-cta-btn',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7 },
        '-=0.5'
      );

      // Floating metric cards
      tl.fromTo(
        '.hero-metric-card',
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.15, duration: 0.8, ease: 'back.out(1.4)' },
        '-=0.4'
      );

      // Right-side visual artwork entrance
      tl.fromTo(
        '.hero-visual-card',
        { opacity: 0, scale: 0.92, x: 35 },
        { opacity: 1, scale: 1, x: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.7'
      );

      // Smooth scroll parallax on Background.png
      gsap.to('.hero-bg-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    },
    containerRef
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[auto] lg:min-h-screen w-full flex flex-col justify-center pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-10 xl:px-16 overflow-hidden bg-[#08090d]"
      aria-label="Introduction"
    >
      {/* Main Hero 2-Column Grid: Left (Text & CTAs) | Right (Workspace PNG Artwork) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
        {/* LEFT COLUMN: Text, Tagline, CTAs, and Badges */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Availability Pill */}
          <div className="hero-pill mb-3 sm:mb-4">
            <Badge variant="pulse" pulseColor="bg-emerald-400" className="px-3.5 py-1 text-xs sm:text-sm">
              <span>{personalInfo.availabilityText}</span>
            </Badge>
          </div>

          {/* Large Split-style Headline */}
          <h1
            ref={headlineRef}
            className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black tracking-tight leading-[1.12] mb-3.5 sm:mb-4 text-left"
          >
            <span className="block overflow-hidden pb-1.5 pt-1">
              <span className="hero-word inline-block text-[var(--text-primary)] pb-1">Engineering</span>{' '}
              <span className="hero-word inline-block text-indigo-400 pb-1">
                Fluid
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5 pt-1">
              <span className="hero-word inline-block text-[var(--text-primary)] pb-1">Digital</span>{' '}
              <span className="hero-word inline-block text-[var(--text-secondary)] pb-1">Realities.</span>
            </span>
          </h1>

          {/* Subtitle in Crisp Pure White Color */}
          <p
            ref={subtitleRef}
            className="max-w-2xl text-sm sm:text-base md:text-[17px] text-white mb-3 sm:mb-4 leading-relaxed font-normal text-left bg-transparent"
          >
            <span className="subtitle-token inline-block text-white font-medium">I am</span>{' '}
            <strong className="subtitle-token inline-block font-extrabold text-white">
              {personalInfo.name}
            </strong>
            <span className="subtitle-token inline-block text-white font-medium">, a</span>{' '}
            <span className="subtitle-token inline-block font-extrabold text-white">
              Full Stack Developer (MERN, Next.js, TypeScript)
            </span>
            <span className="subtitle-token inline-block text-white font-medium">.</span>{' '}
            <span className="subtitle-token inline-block text-white font-medium">
              Building
            </span>{' '}
            <span className="subtitle-token inline-block font-bold text-white">
              production web apps,
            </span>{' '}
            <span className="subtitle-token inline-block font-bold text-white">
              real-time Socket.IO &amp; WebRTC systems,
            </span>{' '}
            <span className="subtitle-token inline-block text-white font-medium">and</span>{' '}
            <span className="subtitle-token inline-block font-bold text-white">
              AI voice &amp; LLM integrations
            </span>
            <span className="subtitle-token inline-block text-white font-medium">.</span>
          </p>

          {/* Animated Philosophical Tagline: IMPOSSIBLE -> I'M POSSIBLE */}
          <AnimatedTagline align="left" className="my-2 sm:my-3" />

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div className="hero-cta-btn">
              <Button
                size="md"
                variant="primary"
                onClick={() => scrollTo('#projects')}
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
                className="px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base"
              >
                Explore Selected Work
              </Button>
            </div>
            <div className="hero-cta-btn flex items-center gap-2">
              <Button
                size="md"
                variant="secondary"
                onClick={openResume}
                rightIcon={<Eye className="w-4 h-4 text-slate-300" />}
                className="px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base cursor-pointer"
              >
                View Resume
              </Button>
              <a
                href={personalInfo.resumeUrl}
                download="Ayush_Kumar_Shinde_Resume.pdf"
                title="Download Official Resume (PDF)"
                aria-label="Download Official Resume (PDF)"
                className="p-2.5 sm:p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95"
              >
                <FileDown className="w-4.5 h-4.5 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Interactive Floating Metric Badges */}
          <div
            ref={badgesRef}
            className="grid grid-cols-2 gap-2.5 sm:gap-3.5 w-full max-w-md"
          >
            {personalInfo.stats.map((stat, idx) => (
              <div
                key={idx}
                className="hero-metric-card p-2.5 sm:p-3.5 rounded-2xl bg-[#0d121f]/80 border border-white/10 backdrop-blur-xl hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/40 flex flex-col items-center justify-center text-center"
              >
                <span className="text-lg sm:text-2xl font-extrabold text-white tracking-tight font-mono">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Protractor (प्रोटेक्टर) Tech Orbit Animation */}
        <div className="lg:col-span-5 flex items-center justify-center relative w-full mt-6 lg:mt-0">
          <div className="hero-visual-card relative w-full flex items-center justify-center">
            {/* Artwork Container with interactive mouse parallax & scroll parallax */}
            <div className="hero-bg-parallax relative flex items-center justify-center">
              <div className="hero-bg-interactive relative flex items-center justify-center">
                <ProtectorOrbit />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
