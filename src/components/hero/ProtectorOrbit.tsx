'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface OrbitIconData {
  id: string;
  name: string;
  category: string;
  color: string;
  glow: string;
  iconSrc: string;
}

// Authentic official skill logos loaded directly from public vector assets
const OUTER_ICONS: OrbitIconData[] = [
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'NoSQL Database',
    color: '#10AA50',
    glow: 'rgba(16, 170, 80, 0.65)',
    iconSrc: '/icons/skills/mongodb.svg',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend Framework',
    color: '#ffffff',
    glow: 'rgba(255, 255, 255, 0.45)',
    iconSrc: '/icons/skills/express.svg',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'JavaScript Runtime',
    color: '#5FA04E',
    glow: 'rgba(95, 160, 78, 0.7)',
    iconSrc: '/icons/skills/nodejs.svg',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Version Control',
    color: '#ffffff',
    glow: 'rgba(255, 255, 255, 0.55)',
    iconSrc: '/icons/skills/github.svg',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'VCS Engine',
    color: '#F05032',
    glow: 'rgba(240, 80, 50, 0.7)',
    iconSrc: '/icons/skills/git.svg',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'UI Library',
    color: '#61DAFB',
    glow: 'rgba(97, 218, 251, 0.7)',
    iconSrc: '/icons/skills/react.svg',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Fullstack Framework',
    color: '#ffffff',
    glow: 'rgba(255, 255, 255, 0.55)',
    iconSrc: '/icons/skills/nextjs.svg',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Styling Engine',
    color: '#06B6D4',
    glow: 'rgba(6, 182, 212, 0.7)',
    iconSrc: '/icons/skills/tailwind.svg',
  },
];

const INNER_ICONS: OrbitIconData[] = [
  {
    id: 'c',
    name: 'C Language',
    category: 'Core Language',
    color: '#00599C',
    glow: 'rgba(0, 89, 156, 0.7)',
    iconSrc: '/icons/skills/c.svg',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'OOP & DSA',
    color: '#004482',
    glow: 'rgba(0, 68, 130, 0.7)',
    iconSrc: '/icons/skills/cpp.svg',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend & Data',
    color: '#3776AB',
    glow: 'rgba(55, 118, 171, 0.7)',
    iconSrc: '/icons/skills/python.svg',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Semantic Markup',
    color: '#E34F26',
    glow: 'rgba(227, 79, 38, 0.7)',
    iconSrc: '/icons/skills/html5.svg',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Responsive Styling',
    color: '#1572B6',
    glow: 'rgba(21, 114, 182, 0.7)',
    iconSrc: '/icons/skills/css3.svg',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'ES6+ Logic',
    color: '#F7DF1E',
    glow: 'rgba(247, 223, 30, 0.7)',
    iconSrc: '/icons/skills/javascript.svg',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Typed Systems',
    color: '#3178C6',
    glow: 'rgba(49, 120, 198, 0.7)',
    iconSrc: '/icons/skills/typescript.svg',
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'API Testing',
    color: '#FF6C37',
    glow: 'rgba(255, 108, 55, 0.7)',
    iconSrc: '/icons/skills/postman.svg',
  },
  {
    id: 'socketio',
    name: 'Socket.IO',
    category: 'Real-Time WebSockets',
    color: '#25C2A0',
    glow: 'rgba(37, 194, 160, 0.75)',
    iconSrc: '/icons/skills/socketio.svg',
  },
];

export function ProtectorOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  // Dynamic responsive scale observer for mobile and tablet screens
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;

      // 1. Desktop screens (>= 1024px): Strictly keep full size without any modifications
      if (windowWidth >= 1024) {
        setScale(1);
        return;
      }

      // 2. Tablet screens (640px to 1023px): Clean comfortable scale (~0.90 - 0.95)
      if (windowWidth >= 640) {
        const tabletScale = Math.min(0.95, Math.max(0.88, (windowWidth - 40) / 720));
        setScale(tabletScale);
        return;
      }

      // 3. Mobile screens (< 640px): Reduced slightly (~0.72 - 0.82) so outer icons never clip or touch edges
      const mobileScale = Math.min(0.82, Math.max(0.68, (windowWidth - 24) / 490));
      setScale(mobileScale);
    };

    updateScale();
    const observer = new ResizeObserver(() => updateScale());
    observer.observe(el);
    if (el.parentElement) {
      observer.observe(el.parentElement);
    }
    window.addEventListener('resize', updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  // Geometric radii in pixels for outer and inner orbit tracks (scaled for larger badges)
  const CENTER = 260;
  const OUTER_RADIUS = 212;
  const INNER_RADIUS = 132;

  return (
    <div
      ref={containerRef}
      className="relative w-full flex items-center justify-center select-none py-2 mx-auto overflow-visible"
      aria-label="Interactive Protractor Tech Radar"
    >
      {/* Responsive Bounding Box: Full 520px on PC (lg:), comfortable fit on tablet (sm:) and mobile */}
      <div
        className="relative flex items-center justify-center shrink-0 w-[360px] min-[390px]:w-[400px] sm:w-[480px] lg:w-[520px] h-[360px] min-[390px]:h-[400px] sm:h-[480px] lg:h-[520px]"
        style={scale !== null ? { width: `${520 * scale}px`, height: `${520 * scale}px` } : undefined}
      >
        {/* Core Stage: Full scale-100 on PC, comfortably scaled on mobile and tablet */}
        <div
          className="w-[520px] h-[520px] origin-center shrink-0 absolute flex items-center justify-center scale-[0.70] min-[390px]:scale-[0.77] sm:scale-[0.92] lg:scale-100"
          style={scale !== null ? { transform: `scale(${scale})` } : undefined}
        >
      {/* SVG Protractor (प्रोटेक्टर) Geometry: Degree ticks, angle rays, concentric rings */}
      <svg
        viewBox="0 0 520 520"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Outer protractor boundary track */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={OUTER_RADIUS}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.4"
          strokeDasharray="5 7"
          strokeOpacity="0.4"
        />

        {/* Inner protractor boundary track */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={INNER_RADIUS}
          fill="none"
          stroke="#818cf8"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          strokeOpacity="0.35"
        />

        {/* Innermost core boundary track */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r="70"
          fill="none"
          stroke="#c084fc"
          strokeWidth="1.2"
          strokeOpacity="0.35"
        />

        {/* Protractor Radial Angle Ticks (0° to 360° every 15 degrees) */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const isMajor = i % 3 === 0;
          const rInner = isMajor ? OUTER_RADIUS - 14 : OUTER_RADIUS - 7;
          const rOuter = OUTER_RADIUS + 5;
          const x1 = Number((CENTER + rInner * Math.cos(angle)).toFixed(2));
          const y1 = Number((CENTER + rInner * Math.sin(angle)).toFixed(2));
          const x2 = Number((CENTER + rOuter * Math.cos(angle)).toFixed(2));
          const y2 = Number((CENTER + rOuter * Math.sin(angle)).toFixed(2));

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isMajor ? '#38bdf8' : '#818cf8'}
              strokeWidth={isMajor ? 1.6 : 0.9}
              strokeOpacity={isMajor ? 0.55 : 0.28}
            />
          );
        })}

        {/* Protractor Crosshairs */}
        <line x1={CENTER} y1="36" x2={CENTER} y2="484" stroke="#818cf8" strokeWidth="0.9" strokeDasharray="4 8" strokeOpacity="0.22" />
        <line x1="36" y1={CENTER} x2="484" y2={CENTER} stroke="#38bdf8" strokeWidth="0.9" strokeDasharray="4 8" strokeOpacity="0.22" />
      </svg>

      {/* Central Hub: Developer Workspace */}
      <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 xl:w-34 xl:h-34 rounded-full p-1 bg-[#13192b] border border-white/20 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0d16] flex items-center justify-center">
          <Image
            src="/images/projects/Background.png"
            alt="Ayush Workspace Core"
            fill
            sizes="160px"
            className="object-cover object-center filter brightness-110 contrast-110 scale-125"
          />
          <div className="absolute bottom-1 px-2.5 py-0.5 rounded-full bg-black/80 border border-cyan-400/50 text-[9px] font-mono font-bold text-cyan-300 tracking-wider">
            AKS.CORE
          </div>
        </div>
      </div>

      {/* OUTER ORBIT RING (Clockwise continuous rotation with ENLARGED ICONS) */}
      <div className="animate-orbit-outer absolute inset-0 flex items-center justify-center pointer-events-none">
        {OUTER_ICONS.map((icon, index) => {
          const total = OUTER_ICONS.length;
          const angle = (index / total) * 2 * Math.PI;
          const x = Number((OUTER_RADIUS * Math.cos(angle)).toFixed(2));
          const y = Number((OUTER_RADIUS * Math.sin(angle)).toFixed(2));

          return (
            <div
              key={icon.id}
              className="absolute pointer-events-auto"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              {/* Counter-rotation to keep icon upright */}
              <div className="animate-orbit-outer-icon relative">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 xl:w-[60px] xl:h-[60px] rounded-full bg-[#13192b] border border-white/20 flex items-center justify-center shadow-lg shadow-black/40"
                >
                  <Image
                    src={icon.iconSrc}
                    alt={icon.name}
                    width={32}
                    height={32}
                    unoptimized
                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain pointer-events-none select-none drop-shadow-md"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* INNER ORBIT RING (Counter-Clockwise continuous rotation with ENLARGED ICONS) */}
      <div className="animate-orbit-inner absolute inset-0 flex items-center justify-center pointer-events-none">
        {INNER_ICONS.map((icon, index) => {
          const total = INNER_ICONS.length;
          const angle = (index / total) * 2 * Math.PI;
          const x = Number((INNER_RADIUS * Math.cos(angle)).toFixed(2));
          const y = Number((INNER_RADIUS * Math.sin(angle)).toFixed(2));

          return (
            <div
              key={icon.id}
              className="absolute pointer-events-auto"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              {/* Counter-rotation to keep icon upright */}
              <div className="animate-orbit-inner-icon relative">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full bg-[#13192b] border border-white/20 flex items-center justify-center shadow-md shadow-black/40"
                >
                  <Image
                    src={icon.iconSrc}
                    alt={icon.name}
                    width={24}
                    height={24}
                    unoptimized
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain pointer-events-none select-none drop-shadow-sm"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
        </div>
      </div>
    </div>
  );
}
