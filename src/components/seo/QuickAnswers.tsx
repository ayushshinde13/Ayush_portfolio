import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { personalInfo } from '@/data/portfolio';
import { MessageSquareText } from 'lucide-react';

interface QuickAnswerItem {
  question: string;
  answer: React.ReactNode;
}

const quickAnswers: QuickAnswerItem[] = [
  {
    question: 'Who is Ayush Kumar Shinde?',
    answer:
      'Ayush Kumar Shinde is a Full Stack Developer (MERN, Next.js, TypeScript) based in Raipur, Chhattisgarh, India. He works full-time on production web apps, real-time systems (Socket.IO, WebRTC, Mediasoup), admin dashboards, and AI voice agents.',
  },
  {
    question: 'Where does Ayush Kumar Shinde currently work?',
    answer:
      'Since July 2026, Ayush works full-time as a Full Stack Developer at Hindustaan Innovations Private Limited, where he built Hindustaan Chat (Socket.IO, WebRTC, Mediasoup, E2EE), Onstay Partner and Onstay admin panels, Project OS, Bhukkadh, and Ghumakkadh.',
  },
  {
    question: 'What technologies does Ayush specialize in?',
    answer:
      'His core stack spans TypeScript, JavaScript (ES6+), Python, Next.js 16, React 19, React Native, Tailwind CSS, shadcn/ui, Node.js, Express.js, MongoDB, PostgreSQL, Socket.IO, WebRTC, WebAssembly, and AI voice tools including Google Gemini, LiveKit, Deepgram, and Murf Falcon.',
  },
  {
    question: 'What are Ayush Kumar Shinde’s featured projects?',
    answer: (
      <>
        His flagship projects include{' '}
        <Link href="/projects/sahayak" className="text-indigo-400 hover:underline font-semibold">
          Sahayak
        </Link>{' '}
        (a Hindi &amp; English voice-first accessibility assistant),{' '}
        <Link href="/projects/edito" className="text-indigo-400 hover:underline font-semibold">
          Edito
        </Link>{' '}
        (a 57+ route privacy-first creative suite running 100% client-side with WebAudio/WASM/WebGPU),{' '}
        <Link href="/projects/taste-pilot" className="text-indigo-400 hover:underline font-semibold">
          Taste Pilot
        </Link>{' '}
        (food ordering with Socket.IO &amp; Razorpay), and{' '}
        <Link href="/projects/room-finder" className="text-indigo-400 hover:underline font-semibold">
          Room Finder
        </Link>{' '}
        (multi-user MERN booking app).
      </>
    ),
  },
  {
    question: 'How can recruiters or teams contact Ayush?',
    answer: (
      <>
        You can reach Ayush directly via email at{' '}
        <a href={`mailto:${personalInfo.email}`} className="text-indigo-400 hover:underline font-semibold">
          {personalInfo.email}
        </a>
        , by phone at {personalInfo.phone}, or through{' '}
        <a
          href={personalInfo.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:underline font-semibold"
        >
          LinkedIn
        </a>
        ,{' '}
        <a
          href={personalInfo.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:underline font-semibold"
        >
          GitHub
        </a>
        , and his official{' '}
        <Link href="/resume" className="text-indigo-400 hover:underline font-semibold">
          Resume
        </Link>
        .
      </>
    ),
  },
];

/**
 * Concise, direct-answer content block for Answer Engine Optimization (AEO),
 * Generative Engine Optimization (GEO), and AI Optimization (AIO).
 * Intentionally rendered as clean semantic HTML without FAQPage JSON-LD
 * (FAQPage rich results are restricted to government/healthcare sites since Aug 2023).
 */
export function QuickAnswers() {
  return (
    <section
      id="quick-answers"
      aria-labelledby="quick-answers-heading"
      className="relative pt-6 sm:pt-10 md:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
        <Badge variant="glow" className="mb-4">
          <MessageSquareText className="w-3.5 h-3.5 mr-1.5" />
          <span>05 / QUICK ANSWERS</span>
        </Badge>
        <h2
          id="quick-answers-heading"
          className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]"
        >
          Profile Summary &amp;{' '}
          <span className="text-indigo-400">Key Facts</span>
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)] mt-3">
          Direct, concise answers about my experience, engineering stack, featured systems, and contact details.
        </p>
      </div>

      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {quickAnswers.map((item, idx) => (
          <GlassCard
            key={item.question}
            className={`p-5 sm:p-6 border-[var(--border-subtle)] hover:border-indigo-500/40 transition-colors ${
              idx === quickAnswers.length - 1 ? 'md:col-span-2' : ''
            }`}
          >
            <dt className="text-sm sm:text-base font-bold text-[var(--text-primary)] mb-2">
              {item.question}
            </dt>
            <dd className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.answer}
            </dd>
          </GlassCard>
        ))}
      </dl>
    </section>
  );
}
