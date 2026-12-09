'use client';

import React, { useState, useRef } from 'react';
import { projects } from '@/data/portfolio';
import { Project } from '@/types/project';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Badge } from '@/components/ui/Badge';
import { useGsapContext } from '@/hooks/useGsapContext';
import { gsap } from '@/lib/gsap';
import { Database } from 'lucide-react';

export function ProjectGrid() {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const fullstackSectionRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    () => {
      gsap.fromTo(
        '.projects-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );

      if (fullstackSectionRef.current) {
        gsap.fromTo(
          fullstackSectionRef.current.querySelectorAll('.project-card-wrapper'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: fullstackSectionRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    },
    containerRef
  );

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative pt-6 sm:pt-12 md:pt-24 pb-8 sm:pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      aria-label="Selected Full-Stack Projects"
    >
      {/* Header */}
      <div className="projects-header flex flex-col items-center text-center mb-10 sm:mb-14">
        <Badge variant="glow" className="mb-4">
          <span>03 / FULL-STACK SYSTEMS</span>
        </Badge>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Engineered end-to-end for{' '}
          <span className="text-indigo-400">
            production.
          </span>
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)] mt-4">
          Full-stack web applications, multilingual AI voice agents, real-time Socket.IO &amp; WebRTC systems, JWT-protected REST APIs, and payment integrations.
        </p>
      </div>

      {/* Full-Stack Projects Section */}
      <div ref={fullstackSectionRef} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider mb-1">
              <Database className="w-4 h-4" />
              <span>Full-Stack &amp; AI Projects</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              MERN, Next.js &amp; AI Systems
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic max-w-md sm:text-right">
            &ldquo;End-to-end architectures owning APIs, databases, auth, real-time transport, and AI agents.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onQuickView={(p) => setActiveModalProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Modal Preview */}
      <ProjectModal
        project={activeModalProject}
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
