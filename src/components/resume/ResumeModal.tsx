'use client';

import React, { useState } from 'react';
import { X, FileDown, ExternalLink, FileText, Check, Copy, Briefcase, GraduationCap, Code2, Sparkles, Award } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeTab, setActiveTab] = useState<'pdf' | 'interactive'>('pdf');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ayush Kumar Shinde Resume Viewer"
      data-lenis-prevent
      className="fixed inset-0 z-[150] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden animate-in fade-in duration-200"
    >
      {/* Dimmed Blurred Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Main Modal Window */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl h-[92vh] sm:h-[90vh] bg-[#0c101b] border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#090d16]/90 backdrop-blur-lg shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>{personalInfo.name}</span>
                <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Official Resume
                </span>
              </h2>
              <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                Full Stack Developer (MERN, Next.js, TypeScript)
              </p>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-black/40 border border-white/10 rounded-xl p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('pdf')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'pdf'
                  ? 'bg-white text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PDF Document
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('interactive')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'interactive'
                  ? 'bg-white text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Summary View
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download="Ayush_Kumar_Shinde_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-200 border border-white text-slate-950 text-xs font-semibold transition-all cursor-pointer"
              title="Download Resume PDF"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
              title="Open PDF in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>New Tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Resume Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 min-h-0 w-full relative bg-[#07090e] overflow-hidden flex flex-col">
          {activeTab === 'pdf' ? (
            <div data-lenis-prevent className="flex-1 min-h-0 w-full h-full flex flex-col">
              <iframe
                src={`${personalInfo.resumeUrl}#view=FitH&toolbar=1`}
                title="Ayush Kumar Shinde Resume PDF"
                className="w-full h-full border-0 bg-[#1e222d]"
              />

              <div className="sm:hidden p-3 bg-[#0d121f] border-t border-white/10 text-center text-xs text-slate-300 flex items-center justify-between">
                <span>PDF not rendering on your phone?</span>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-200 text-slate-950 font-semibold text-xs border border-white"
                >
                  Open Fullscreen
                </a>
              </div>
            </div>
          ) : (
            <div
              data-lenis-prevent
              tabIndex={0}
              className="flex-1 min-h-0 w-full overflow-y-auto overscroll-contain p-4 sm:p-8 space-y-8 max-w-4xl mx-auto text-slate-200 custom-scrollbar focus:outline-none"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: '#6366f1 rgba(255, 255, 255, 0.08)',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {/* Top Contact Strip */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-white tracking-tight">
                      AYUSH KUMAR SHINDE
                    </h1>
                    <p className="text-sm text-indigo-400 font-mono mt-1">
                      Raipur, Chhattisgarh &bull; +91 74705 25135
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-mono">
                      {personalInfo.email}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied Email!' : 'Copy Email'}</span>
                    </button>
                    <a
                      href="https://ayush-sites.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/20 transition-colors"
                    >
                      ayush-sites.vercel.app
                    </a>
                    <a
                      href="https://www.linkedin.com/in/ayush-shinde--"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com/ayushshinde13"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold hover:bg-white/10 transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-3 border-t border-white/10">
                  Full Stack Developer (MERN, Next.js, TypeScript) working full-time on production web apps, real-time systems (Socket.IO, WebRTC) and admin dashboards, with hands-on AI integration (LLM APIs, AI voice agents using Gemini, Deepgram and Murf Falcon). Experienced in SEO-optimized, responsive apps deployed with Render, Netlify, Railway and Vercel.
                </p>
              </div>

              {/* Experience */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Briefcase className="w-4 h-4" />
                  <span>Experience</span>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-white">
                      Full Stack Developer — Hindustaan Innovations Private Limited (Full-time)
                    </h3>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                      Jul 2026 – Present
                    </span>
                  </div>
                  <p className="text-xs font-mono text-indigo-300">
                    Tech: Next.js, React.js, TypeScript, Tailwind CSS, Socket.IO, React Native, Node.js, Express.js, REST APIs, Redux, MongoDB, SQL, PostgreSQL
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside">
                    <li>Built Hindustaan Chat, a real-time chat app (Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Node.js, Socket.IO, WebRTC, Mediasoup) with JWT and QR-code authentication, E2EE and Playwright tests.</li>
                    <li>Developed the Bhukkadh (food) and Ghumakkadh (travel) app portfolios and landing pages, plus a food delivery landing page and rider app portfolio.</li>
                    <li>Developed a React Native web app for Onstay Partner and a full-stack Onstay project with a complete admin panel; also built a Project OS admin panel with shadcn components.</li>
                    <li>Implemented SEO, AEO, AIO and GEO (meta tags, JSON-LD, OpenGraph, structured content, performance tuning) across company websites.</li>
                    <li>Maintained frontend and backend features and integrated REST APIs; built a Project OS platform to monitor work and track project progress.</li>
                  </ul>
                </div>
              </section>

              {/* Projects */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Code2 className="w-4 h-4" />
                  <span>Projects</span>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {/* Sadie */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-white text-sm sm:text-base">
                        Sadie – AI Voice Agent | Voice for Bharat Challenge 2026 (Murf AI)
                      </h4>
                      <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
                        Railway + Docker
                      </span>
                    </div>
                    <p className="text-xs font-mono text-indigo-300">
                      Stack: Next.js, TypeScript, Python, LiveKit Agents, Google Gemini, Deepgram Nova-3, Murf Falcon, Docker, Railway
                    </p>
                    <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Built a multilingual AI voice agent (Deepgram STT, Gemini LLM with tool calling, Murf Falcon TTS) with a Next.js dashboard, deployed on Railway.</li>
                    </ul>
                  </div>

                  {/* Taste Pilot */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-white text-sm sm:text-base">
                        Taste Pilot | Full-Stack Food Ordering Platform
                      </h4>
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <a
                          href="https://taste-pilot-blond.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:underline flex items-center gap-1"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href="https://github.com/ayushshinde13/taste-pilot"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white flex items-center gap-1"
                        >
                          GitHub <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-indigo-300">
                      Stack: Next.js, TypeScript, React, Node.js, Express.js, MongoDB, Socket.IO, Razorpay
                    </p>
                    <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Built a food ordering platform with cart management and Razorpay payment integration.</li>
                      <li>Implemented real-time order tracking using Socket.IO with a Next.js and TypeScript frontend.</li>
                      <li>Secured the app with JWT, bcrypt and protected API routes.</li>
                    </ul>
                  </div>

                  {/* Room Finder */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-white text-sm sm:text-base">
                        Room Finder Application | MERN Stack
                      </h4>
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <a
                          href="https://room-finder-mern.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:underline flex items-center gap-1"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href="https://github.com/ayushshinde13/room-finder-mern"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white flex items-center gap-1"
                        >
                          GitHub <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-indigo-300">
                      Stack: React.js, Node.js, Express.js, MongoDB, JWT, REST APIs, Tailwind CSS
                    </p>
                    <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Built a multi-user MERN application with role-based booking management for users and owners.</li>
                      <li>Implemented JWT authentication and RESTful APIs with Express.js and MongoDB; responsive UI with Tailwind CSS.</li>
                    </ul>
                  </div>

                  {/* Edito */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-white text-sm sm:text-base">
                        Edito | Privacy-First Browser-Based Creative Suite
                      </h4>
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <a
                          href="https://edit-studio-beta.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:underline flex items-center gap-1"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                        <a
                          href="https://github.com/ayushshinde13/edit_studio"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white flex items-center gap-1"
                        >
                          GitHub <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-indigo-300">
                      Stack: Next.js 16, React 19, TypeScript, Tailwind CSS, Web Audio API, WebAssembly, WebGPU, Canvas/WebGL, Express.js, MongoDB
                    </p>
                    <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Built a creative suite with 57+ routes for audio, video and image tools, including AI stem separation, vocal remover, watermark and background removal.</li>
                      <li>Engineered 100% client-side processing (Web Audio API, WebAssembly, Canvas, MediaRecorder) so user media never leaves the device; used lamejs, fflate, idb and IndexedDB.</li>
                      <li>Built an Express.js backend with JWT auth guards, rate limiting and an automated API test suite; added in-memory ZIP export with fflate.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Technical Skills */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Technical Skills</span>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5 text-xs sm:text-sm">
                  <p><strong className="text-white">Languages:</strong> <span className="text-slate-300">JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3</span></p>
                  <p><strong className="text-white">Frontend:</strong> <span className="text-slate-300">React.js, Next.js, React Native, Redux, Tailwind CSS, shadcn/ui, Radix UI, Framer Motion, GSAP, Vite</span></p>
                  <p><strong className="text-white">Backend:</strong> <span className="text-slate-300">Node.js, Express.js, Flask, REST APIs, Socket.IO (WebSockets), JWT Authentication</span></p>
                  <p><strong className="text-white">Databases:</strong> <span className="text-slate-300">MongoDB, Mongoose, PostgreSQL, MySQL, SQLite, SQL</span></p>
                  <p><strong className="text-white">AI &amp; Voice:</strong> <span className="text-slate-300">Google Gemini, Ollama, LiveKit, Deepgram, Murf Falcon, AI Voice Agents, LLM &amp; AI API Integration</span></p>
                  <p><strong className="text-white">Real-Time &amp; Media:</strong> <span className="text-slate-300">WebRTC, Mediasoup, Web Audio API, WebAssembly, WebGPU, Canvas API, WebGL</span></p>
                  <p><strong className="text-white">Other:</strong> <span className="text-slate-300">SEO, Admin Panel Development, Razorpay, bcrypt, E2EE, Git, GitHub, Postman</span></p>
                  <p><strong className="text-white">CS Fundamentals:</strong> <span className="text-slate-300">DSA, OOPs, DBMS, Operating Systems</span></p>
                </div>
              </section>

              {/* Education */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-bold text-white text-sm">B.Tech — Computer Science &amp; Engineering</h4>
                      <span className="text-xs font-mono text-indigo-400 font-semibold shrink-0">2022 – 2026</span>
                    </div>
                    <p className="text-xs text-slate-300 font-mono font-medium">CGPA: 7.3 / 10</p>
                    <p className="text-xs text-slate-400">SSIPMT, Raipur (CSVTU Affiliated, AICTE Approved) — First Division</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-bold text-white text-sm">Higher Secondary (Class XII)</h4>
                      <span className="text-xs font-mono text-indigo-400 font-semibold shrink-0">2020 – 2021</span>
                    </div>
                    <div className="flex justify-between items-baseline gap-2">
                      <h4 className="font-bold text-white text-sm">High School (Class X)</h4>
                      <span className="text-xs font-mono text-indigo-400 font-semibold shrink-0">2018 – 2019</span>
                    </div>
                    <p className="text-xs text-slate-400">Bharat Mata Higher Secondary School, Tatibandh, Raipur</p>
                  </div>
                </div>
              </section>

              {/* Certifications & Achievements */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Certifications &amp; Achievements</span>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 text-xs sm:text-sm text-slate-300">
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Participated in the 10-day Bharat Voice Agent program (Voice for Bharat Challenge 2026) organized by Murf AI.</li>
                    <li>3rd Prize, Arduino project competition | 1st Prize, Group Song, CSVTU Youth Festival | NSS &apos;B&apos; Certificate.</li>
                  </ul>
                </div>
              </section>

              {/* Bottom Quick Download Banner */}
              <div className="p-6 rounded-2xl bg-[#0e121e] border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left mb-8">
                <div>
                  <h4 className="font-bold text-white text-base">Want a copy for review?</h4>
                  <p className="text-xs text-slate-400">Download the official print-ready PDF resume file.</p>
                </div>
                <a
                  href={personalInfo.resumeUrl}
                  download="Ayush_Kumar_Shinde_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-200 border border-white text-slate-950 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
