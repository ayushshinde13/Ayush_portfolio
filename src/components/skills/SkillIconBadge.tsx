'use client';

import React from 'react';
import Image from 'next/image';

type SkillIconType =
  | 'html5'
  | 'css3'
  | 'react'
  | 'typescript'
  | 'cpp'
  | 'tailwind'
  | 'vite'
  | 'motion'
  | 'nodejs'
  | 'mongodb'
  | 'jwt'
  | 'streamlit'
  | 'socketio'
  | 'sql'
  | 'python'
  | 'git'
  | 'postman'
  | 'flask'
  | 'ai'
  | 'cs'
  | 'redux'
  | 'webaudio'
  | 'webrtc'
  | 'seo'
  | 'default';

function getSkillIconType(rawName: string): SkillIconType {
  const name = rawName.trim().toLowerCase();

  // 1. Exact full-name matches for portfolio data
  if (name === 'html5 & css3') return 'html5';
  if (name === 'react.js, next.js & react native') return 'react';
  if (name === 'javascript (es6+) & typescript') return 'typescript';
  if (name === 'tailwind css, shadcn/ui & radix ui') return 'tailwind';
  if (name === 'redux, framer motion, gsap & vite') return 'redux';
  if (name === 'node.js & express.js') return 'nodejs';
  if (name === 'flask & python backends') return 'flask';
  if (name === 'mongodb & mongoose') return 'mongodb';
  if (name === 'rest apis & jwt authentication') return 'jwt';
  if (name === 'socket.io (websockets)') return 'socketio';
  if (name === 'postgresql, mysql, sqlite & sql') return 'sql';
  if (name === 'python & sql') return 'python';
  if (name === 'git, github & postman') return 'git';
  if (name === 'google gemini & ollama') return 'ai';
  if (name === 'livekit, deepgram & murf falcon') return 'ai';
  if (name === 'ai voice agents & llm integration') return 'ai';
  if (name === 'webrtc & mediasoup') return 'webrtc';
  if (name === 'web audio api & webassembly') return 'webaudio';
  if (name === 'webgpu, canvas api & webgl') return 'webaudio';
  if (name === 'admin panels, razorpay, bcrypt & e2ee') return 'jwt';
  if (name === 'seo (aeo/aio/geo) & cloud deployments') return 'seo';
  if (name === 'cs fundamentals (dsa, oops, dbms, os)') return 'cs';

  // 2. Keyword fallbacks
  if (name.includes('html') || name.includes('a11y')) return 'html5';
  if (name.includes('css3') || name.includes('css')) return 'css3';
  if (name.includes('react') || name.includes('next')) return 'react';
  if (name.includes('typescript') || name.includes('javascript') || name.includes('es6')) return 'typescript';
  if (name.includes('c++') || name.startsWith('c &') || name.includes('c / c++')) return 'cpp';
  if (name.includes('tailwind') || name.includes('shadcn') || name.includes('radix')) return 'tailwind';
  if (name.includes('vite') || name.includes('tooling')) return 'vite';
  if (name.includes('framer') || name.includes('gsap') || name.includes('motion')) return 'motion';
  if (name.includes('flask')) return 'flask';
  if (name.includes('node') || name.includes('express')) return 'nodejs';
  if (name.includes('mongo') || name.includes('mongoose')) return 'mongodb';
  if (name.includes('jwt') || name.includes('auth') || name.includes('e2ee') || name.includes('bcrypt')) return 'jwt';
  if (name.includes('streamlit')) return 'streamlit';
  if (name.includes('socket') || name.includes('websocket')) return 'socketio';
  if (name.includes('sql') || name.includes('postgres') || name.includes('mysql') || name.includes('sqlite')) return 'sql';
  if (name.includes('python')) return 'python';
  if (name.includes('git') || name.includes('github')) return 'git';
  if (name.includes('postman') || name.includes('api testing')) return 'postman';
  if (name.includes('redux')) return 'redux';
  if (name.includes('webrtc') || name.includes('mediasoup')) return 'webrtc';
  if (name.includes('audio') || name.includes('webassembly') || name.includes('wasm') || name.includes('webgpu') || name.includes('webgl')) return 'webaudio';
  if (name.includes('seo') || name.includes('deploy')) return 'seo';
  if (name.includes('ai') || name.includes('gemini') || name.includes('ollama') || name.includes('livekit') || name.includes('deepgram') || name.includes('murf')) return 'ai';
  if (name.includes('cs fundamentals') || name.includes('dsa') || name.includes('oop') || name.includes('dbms') || name.includes('operating systems')) return 'cs';

  return 'default';
}

interface SkillIconBadgeProps {
  name: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SkillIconBadge({ name, size = 'sm', className = '' }: SkillIconBadgeProps) {
  const iconType = getSkillIconType(name);
  const containerSizes = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-9 h-9 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4.5 h-4.5' : 'w-5 h-5';
  const imgPixelSize = size === 'sm' ? 18 : 20;

  switch (iconType) {
    case 'html5':
      return (
        <div className={`${containerSizes} bg-[#E34F26]/10 border border-[#E34F26]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/html5.svg"
            alt="HTML5"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'css3':
      return (
        <div className={`${containerSizes} bg-[#1572B6]/10 border border-[#1572B6]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/css3.svg"
            alt="CSS3"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'nodejs':
      return (
        <div className={`${containerSizes} bg-[#5FA04E]/10 border border-[#5FA04E]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/nodejs.svg"
            alt="Node.js"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'postman':
      return (
        <div className={`${containerSizes} bg-[#FF6C37]/10 border border-[#FF6C37]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/postman.svg"
            alt="Postman"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'motion':
      return (
        <div className={`${containerSizes} bg-gradient-to-br from-[#F0028A]/10 via-[#7000FF]/10 to-[#0080FF]/10 border border-[#7000FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/framermotion.svg"
            alt="Framer Motion"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'react':
      return (
        <div className={`${containerSizes} bg-[#61DAFB]/10 border border-[#61DAFB]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/react.svg"
            alt="React"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'typescript':
      return (
        <div className={`${containerSizes} bg-[#3178C6]/10 border border-[#3178C6]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/typescript.svg"
            alt="TypeScript"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'cpp':
      return (
        <div className={`${containerSizes} bg-[#00599C]/10 border border-[#00599C]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/cpp.svg"
            alt="C++"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'tailwind':
      return (
        <div className={`${containerSizes} bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/tailwind.svg"
            alt="Tailwind CSS"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'vite':
      return (
        <div className={`${containerSizes} bg-[#BD34FE]/10 border border-[#BD34FE]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/vite.svg"
            alt="Vite"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'mongodb':
      return (
        <div className={`${containerSizes} bg-[#10AA50]/10 border border-[#10AA50]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/mongodb.svg"
            alt="MongoDB"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'jwt':
      return (
        <div className={`${containerSizes} bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/jwt.svg"
            alt="JWT"
            width={size === 'sm' ? 24 : 28}
            height={size === 'sm' ? 24 : 28}
            unoptimized
            className={`${size === 'sm' ? 'w-6 h-5' : 'w-7 h-5.5'} object-contain`}
          />
        </div>
      );

    case 'streamlit':
      return (
        <div className={`${containerSizes} bg-[#FF4B4B]/10 border border-[#FF4B4B]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/streamlit.svg"
            alt="Streamlit"
            width={size === 'sm' ? 24 : 28}
            height={size === 'sm' ? 24 : 28}
            unoptimized
            className={`${size === 'sm' ? 'w-6 h-5' : 'w-7 h-5.5'} object-contain`}
          />
        </div>
      );

    case 'socketio':
      return (
        <div className={`${containerSizes} bg-[#25C2A0]/10 border border-[#25C2A0]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/socketio.svg"
            alt="Socket.IO"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'sql':
      return (
        <div className={`${containerSizes} bg-[#336791]/10 border border-[#336791]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/mysql.svg"
            alt="SQL"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'python':
      return (
        <div className={`${containerSizes} bg-[#3776AB]/10 border border-[#3776AB]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/python.svg"
            alt="Python"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'git':
      return (
        <div className={`${containerSizes} bg-[#F05032]/10 border border-[#F05032]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/git.svg"
            alt="Git"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'flask':
      return (
        <div className={`${containerSizes} bg-[#2BAFC4]/10 border border-[#2BAFC4]/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <Image
            src="/icons/skills/flask-icon.svg"
            alt="Flask"
            width={imgPixelSize}
            height={imgPixelSize}
            unoptimized
            className={`${iconSize} object-contain`}
          />
        </div>
      );

    case 'ai':
      return (
        <div className={`${containerSizes} bg-[#A855F7]/10 border border-[#A855F7]/30 flex items-center justify-center text-[#A855F7] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-[#A855F7] stroke-2`}>
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" fill="#A855F7" fillOpacity="0.25" />
            <path d="M19 17l1 2.5L22.5 20.5 20 21.5 19 24l-1-2.5-2.5-1 2.5-1 1-2.5z" />
          </svg>
        </div>
      );

    case 'cs':
      return (
        <div className={`${containerSizes} bg-[#6366F1]/10 border border-[#6366F1]/30 flex items-center justify-center text-[#6366F1] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-[#6366F1] stroke-2`}>
            <rect x="2" y="3" width="6" height="6" rx="1.5" />
            <rect x="16" y="3" width="6" height="6" rx="1.5" />
            <rect x="9" y="15" width="6" height="6" rx="1.5" />
            <path d="M5 9v3a2 2 0 0 0 2 2h5m7-5v3a2 2 0 0 1-2 2h-5m0 0v1" />
          </svg>
        </div>
      );

    case 'redux':
      return (
        <div className={`${containerSizes} bg-[#764ABC]/10 border border-[#764ABC]/30 flex items-center justify-center text-[#764ABC] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-current`}>
            <path d="M12.92 3.66c-.6-.78-1.57-1.16-2.52-1.01-1.39.22-2.39 1.4-2.39 2.81v.83c-1.33.27-2.48 1.15-3.05 2.39-.77 1.66-.4 3.66.92 4.93l-.33.68c-.68 1.41-.43 3.12.63 4.28 1.05 1.15 2.72 1.58 4.2.98.42-.17.81-.43 1.13-.75.64.44 1.41.69 2.21.69 1.66 0 3.12-1.07 3.64-2.65.25-.76.24-1.58-.04-2.33 1.05-.98 1.54-2.43 1.29-3.84-.3-1.68-1.63-2.99-3.3-3.26v-.72c0-1.12-.66-2.13-1.69-2.58l-.69-.4zm-2.91.8c.45-.07.91.11 1.2.49l.64.84-1.03.22c-.68.15-1.29.47-1.8.93v-.81c0-.79.46-1.5 1.18-1.64l-.19-.03zm4.72 6.53c.96.15 1.72.9 1.89 1.86.15.82-.14 1.65-.75 2.22l-.76.71.5.91c.21.38.3.81.25 1.25-.13.93-.84 1.67-1.77 1.83-.49.08-.98-.03-1.4-.3l-.86-.56-.63.8c-.23.29-.53.51-.87.65-1.04.42-2.22.11-2.96-.7-.75-.82-.92-2.02-.44-3.01l.4-.83-.73-.7c-.93-.89-1.19-2.3-.64-3.48.4-1.04 1.34-1.75 2.45-1.84l1.04-.08.31-1c.42-1.35 1.66-2.28 3.08-2.28.4 0 .79.08 1.16.24l.11.05-.2.53c-.31.81-.39 1.69-.23 2.54l.17.91.93.15z"/>
          </svg>
        </div>
      );

    case 'webaudio':
      return (
        <div className={`${containerSizes} bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center text-[#06B6D4] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-current stroke-2`}>
            <path d="M2 10v4" />
            <path d="M6 6v12" />
            <path d="M10 3v18" />
            <path d="M14 8v8" />
            <path d="M18 5v14" />
            <path d="M22 10v4" />
          </svg>
        </div>
      );

    case 'webrtc':
      return (
        <div className={`${containerSizes} bg-[#22D3EE]/10 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-current stroke-2`}>
            <circle cx="12" cy="12" r="3" />
            <path d="M5 12a7 7 0 0 1 7-7" />
            <path d="M19 12a7 7 0 0 1-7 7" />
            <path d="M2 12a10 10 0 0 1 10-10" />
            <path d="M22 12a10 10 0 0 1-10 10" />
          </svg>
        </div>
      );

    case 'seo':
      return (
        <div className={`${containerSizes} bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-current stroke-2`}>
            <circle cx="12" cy="12" r="9" />
            <path d="M3.6 9h16.8" />
            <path d="M3.6 15h16.8" />
            <path d="M12 3a14.5 14.5 0 0 1 0 18" />
            <path d="M12 3a14.5 14.5 0 0 0 0 18" />
          </svg>
        </div>
      );

    default:
      return (
        <div className={`${containerSizes} bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform shrink-0 ${className}`}>
          <svg viewBox="0 0 24 24" className={`${iconSize} fill-none stroke-currentColor stroke-2`}>
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
      );
  }
}
