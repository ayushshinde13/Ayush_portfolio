import { Project, ProjectCategory } from '@/types/project';
import { SkillCategory, SkillItem } from '@/types/skill';
import { ExperienceItem, Testimonial } from '@/types/testimonial';
import { ExperienceEntry } from '@/types/experience';

export const personalInfo = {
  name: 'Ayush Kumar Shinde',
  firstName: 'Ayush',
  lastName: 'Shinde',
  initials: 'AKS',
  title: 'Full Stack Developer & MERN Stack Developer',
  tagline: 'Full Stack Developer crafting responsive, production-ready React & Next.js applications, privacy-first creative suites, and scalable MERN systems.',
  shortBio: "I'm a Full Stack Developer with hands-on experience building production-grade web applications, privacy-first creative suites, and real-time systems. Currently building live products at Hindustaan Innovations Private Limited.",
  detailedBio: [
    'I am a Full Stack Developer currently working at Hindustaan Innovations Private Limited, where I build and maintain frontend and backend features for company products — including a real-time chat application with live messaging, an internal Project OS platform for tracking work progress and developer velocity, and landing and rider portfolios (Bhukkadh & Ghumakkadh).',
    'Outside of my professional role, I independently architect and ship full-stack applications end-to-end: Edito (a 100% client-side privacy-first creative suite with 57+ routes covering audio, video, and image tools), Taste Pilot (a full-stack Swiggy-inspired platform with Razorpay and Socket.IO), and multi-user room discovery systems. I graduated with a B.Tech in Computer Science & Engineering (First Division) from CSVTU Bhilai / SSIPMT Raipur and obsess over clean architecture, performance, and solid engineering.'
  ],
  location: 'Raipur, Chhattisgarh, India (Open to Remote Globally)',
  timezone: 'Asia/Kolkata (GMT+5:30)',
  email: 'ayushshinde225@gmail.com',
  phone: '+91 74705 25135',
  availableForHire: true,
  availabilityText: 'Available for Full Stack & MERN roles',
  resumeUrl: '/resume.pdf',
  siteUrl: 'https://ayush-sites.vercel.app',
  socials: {
    github: 'https://github.com/ayushshinde13',
    linkedin: 'https://www.linkedin.com/in/ayush-shinde--',
    twitter: 'https://x.com/ayushcodes',
    site: 'https://ayush-sites.vercel.app',
    email: 'mailto:ayushshinde225@gmail.com',
  },
  stats: [
    { label: 'Live Projects Shipped', value: '7+', numeric: 7 },
    { label: 'B.Tech CSE CGPA', value: '7.3', numeric: 7.3 },
    { label: 'Creative Studio Tools', value: '57+', numeric: 57 },
  ],
  principles: [
    {
      number: '01',
      title: 'Responsive & Intentional UI',
      description: 'Crafting pixel-perfect, accessible component hierarchies with React, TypeScript, and Tailwind that feel lightning fast.'
    },
    {
      number: '02',
      title: 'End-to-End Reliability',
      description: 'Building secure RESTful backends, JWT token lifecycle management, and database schemas that scale gracefully.'
    },
    {
      number: '03',
      title: 'Privacy & Production-First',
      description: 'Zero layout shift, 100% client-side WebAssembly processing when privacy matters, and automated API validation.'
    }
  ],
  education: [
    {
      degree: 'B.Tech — Computer Science & Engineering',
      institution: 'SSIPMT, Raipur (CSVTU Affiliated, AICTE Approved)',
      period: 'Apr – May 2026',
      grade: 'CGPA: 7.3 / 10',
      description: 'Graduated with a B.Tech (CSE) degree in First Division from Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai. Focused on full-stack development, modern web architectures, data structures, algorithms, and high-performance applications.'
    },
    {
      degree: 'Higher Secondary (Class XII) & High School (Class X)',
      institution: 'Bharat Mata Higher Secondary School, Tatibandh, Raipur',
      period: '2020 — 2022',
      grade: 'First Division',
      description: 'Completed Higher Secondary and High School education with a strong academic foundation in Science and Mathematics.'
    }
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'Graduated B.Tech CSE in First Division',
      organization: 'CSVTU Bhilai / SSIPMT Raipur',
      description: 'Graduated with a B.Tech (CSE) degree in First Division from Chhattisgarh Swami Vivekanand Technical University, Bhilai.',
      badge: 'Academic Distinction'
    },
    {
      id: 'ach-2',
      title: '3rd Prize in Arduino Project Competition',
      organization: 'Engineering Innovation Contest',
      description: 'Secured 3rd Prize in an Arduino project competition showcasing embedded microcontrollers and software automation.',
      badge: 'Hardware & IoT'
    },
    {
      id: 'ach-3',
      title: '1st Prize (Inter-College) & 2nd Prize (Zonal) in Group Song',
      organization: 'CSVTU Annual Youth Festival',
      description: 'Won 1st Prize at inter-college level and 2nd Prize at zonal level in Group Song at the CSVTU Annual Youth Festival.',
      badge: 'Cultural Excellence'
    },
    {
      id: 'ach-4',
      title: 'NSS (National Service Scheme) "B" Certificate',
      organization: 'National Service Scheme (NSS)',
      description: 'Earned the NSS \'B\' Certificate for dedicated community service, social leadership, and youth development.',
      badge: 'Leadership & Service'
    }
  ],
  interests: [
    'Continuous Learning & Growth',
    'Problem Solving',
    'Full-Stack Development',
    'AI-Powered Applications'
  ]
};

export const achievements = personalInfo.achievements;
export const interests = personalInfo.interests;

export const projects: Project[] = [
  // SECTION 1: FULLSTACK & CREATIVE SUITE (MERN & NEXT.JS)
  {
    id: 'edito',
    slug: 'edito',
    title: 'Edito – Privacy-First Browser-Based Creative Suite',
    tagline: '100% client-side creative suite with 57+ routes covering audio, video, and image tools',
    category: 'fullstack',
    categoryLabel: 'MERN Stack Projects',
    year: 2026,
    summary: 'An all-in-one privacy-first creative suite with 57+ routes covering audio, video, and image tools.',
    highlights: [
      'Built an all-in-one creative suite with 57+ routes covering audio, video, and image tools, including AI stem separation, vocal remover, and watermark and background removal',
      'Engineered 100% client-side processing using Web Audio API, WebAssembly, Canvas, and MediaRecorder, so user media never leaves the device',
      'Built an Express.js backend with JWT auth guards, rate limiting, and an automated API test suite; added in-memory ZIP export with fflate',
      'Live on Vercel; enables studio-grade media manipulation with zero cloud upload delays'
    ],
    architectureHighlights: [
      'Neural AI stem separation isolating vocals, accompaniment, drums, and bass via local WebAssembly graphs',
      'Photoshop-grade video watermark removal with real-time cursor canvas interaction and smart texture healing',
      'Zero cloud data exposure: Web Workers and Web Audio API handle all heavy media computation client-side'
    ],
    impact: 'Live on Vercel; enables instant studio-grade media processing with complete privacy and zero server upload delays.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'WebAssembly', 'Canvas/WebGL', 'Express.js', 'MongoDB'],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'WebAssembly', 'Canvas/WebGL', 'Express.js', 'MongoDB', 'fflate', 'JWT'],
    tags: ['Next.js', 'React', 'WebAssembly', 'Web Audio API', 'Canvas', 'Express.js', 'MongoDB'],
    featured: true,
    image: '/images/projects/edito.png',
    accentColor: '#6366F1',
    liveUrl: 'https://edit-studio-beta.vercel.app/',
    githubUrl: 'https://github.com/ayushshinde13/edit_studio',
    links: {
      live: 'https://edit-studio-beta.vercel.app/',
      github: 'https://github.com/ayushshinde13/edit_studio'
    },
    metrics: [
      { label: 'Creative Tools', value: '57+ Routes' },
      { label: 'Data Privacy', value: '100% Local' },
      { label: 'Architecture', value: 'WASM + WebAudio' }
    ],
    description: 'An all-in-one creative suite with 57+ routes covering audio, video, and image tools, featuring 100% client-side processing using Web Audio API, WebAssembly, and Canvas/WebGL.',
    overview: 'Edito addresses the core privacy vulnerability and bandwidth bottleneck of cloud creative tools. Traditional platforms force users to upload gigabytes of personal media to external servers. Edito processes all operations 100% locally on the device using modern WebAssembly, Web Audio API, and Canvas 2D.',
    challenge: 'Executing complex neural audio stem separation, video watermark inpainting, and multitrack mixing in the browser without UI freezes or memory leaks.',
    solution: 'Designed an off-thread Web Worker architecture with WebAssembly kernels, implemented streaming in-memory ZIP archives with fflate, and built intelligent texture healing shaders.'
  },
  {
    id: 'taste-pilot',
    slug: 'taste-pilot',
    title: 'Taste Pilot | Full-Stack Food Ordering Platform',
    tagline: 'Swiggy-inspired food ordering platform with cart management, JWT auth, and Razorpay',
    category: 'fullstack',
    categoryLabel: 'MERN Stack Projects',
    year: 2025,
    summary: 'A full-stack food ordering platform with cart management, Razorpay payment integration, and Socket.IO live order tracking.',
    highlights: [
      'Built a full-stack food ordering platform with cart management and Razorpay payment integration',
      'Implemented real-time order tracking using Socket.IO with a Next.js and TypeScript frontend',
      'Designed a secure authentication system using JWT, bcrypt, and protected API routes',
      'Live and deployed on Vercel with MongoDB cloud database connectivity'
    ],
    architectureHighlights: [
      'Event-driven order lifecycle updates broadcasting live kitchen-to-doorstep milestones',
      'MongoDB Mongoose schemas for users, restaurants, menu items, orders, and payment receipts',
      'Next.js and Express backend API architecture handling cart validation and webhook confirmations'
    ],
    impact: 'Live on Vercel; successfully processes end-to-end simulated ordering flows with live payment confirmation.',
    stack: ['Next.js', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay'],
    techStack: ['Next.js', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay', 'Tailwind CSS'],
    tags: ['Next.js', 'React', 'TypeScript', 'Socket.IO', 'Razorpay', 'MongoDB', 'Node.js', 'Express.js'],
    featured: true,
    image: '/images/projects/taste-pilot.png',
    accentColor: '#F97316',
    liveUrl: 'https://taste-pilot-blond.vercel.app/',
    githubUrl: 'https://github.com/ayushshinde13/taste-pilot',
    links: {
      live: 'https://taste-pilot-blond.vercel.app/',
      github: 'https://github.com/ayushshinde13/taste-pilot'
    },
    metrics: [
      { label: 'Real-Time Sync', value: 'Socket.IO' },
      { label: 'Payment Gateway', value: 'Razorpay' },
      { label: 'Authentication', value: 'JWT + Bcrypt' }
    ],
    description: 'A full-stack food ordering platform with cart management, Razorpay payment integration, real-time order tracking using Socket.IO, and secure JWT authentication.',
    overview: 'Taste Pilot simulates the full complexity of a modern food delivery ecosystem. From restaurant browsing and customizable carts to real-time driver/kitchen status updates and payment receipts.',
    challenge: 'Synchronizing real-time order state between multiple connected clients while maintaining transactional payment integrity.',
    solution: 'Integrated Socket.IO rooms per order ID coupled with transactional Razorpay webhook handlers and MongoDB status updates.'
  },
  {
    id: 'room-finder',
    slug: 'room-finder',
    title: 'Room Finder Application',
    tagline: 'Multi-user MERN stack room discovery & reservation platform with role-based access',
    category: 'fullstack',
    categoryLabel: 'MERN Stack Projects',
    year: 2025,
    summary: 'A multi-user MERN stack application with full booking management across user roles and responsive UI.',
    highlights: [
      'Designed a multi-user MERN stack application with full booking management across user roles',
      'Implemented JWT-based authentication and RESTful APIs using Express.js and MongoDB',
      'Built a responsive UI with Tailwind CSS for seamless room discovery and booking experience'
    ],
    architectureHighlights: [
      'Role-based middleware interceptors safeguarding administrative and owner endpoints',
      'Multi-image property uploads and amenity tag filtering in MongoDB',
      'Responsive accommodation showcase grid optimized for mobile and desktop screens'
    ],
    impact: 'Live on Vercel; empowers property owners to list accommodations and prospective tenants to reserve rooms with verifiable status updates.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    featured: true,
    image: '/images/projects/room-finder.png',
    accentColor: '#10B981',
    liveUrl: 'https://room-finder-mern.vercel.app/',
    githubUrl: 'https://github.com/ayushshinde13/room-finder-mern',
    links: {
      live: 'https://room-finder-mern.vercel.app/',
      github: 'https://github.com/ayushshinde13/room-finder-mern'
    },
    metrics: [
      { label: 'Role System', value: 'Multi-User JWT' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'UI Styling', value: 'Tailwind CSS' }
    ],
    description: 'A multi-user MERN stack application with full booking management across user roles, JWT authentication, Express RESTful APIs, and a responsive Tailwind CSS UI.',
    overview: 'Room Finder simplifies accommodation discovery for students and professionals. The platform separates tenant search from owner listing management with role-based security.',
    challenge: 'Structuring flexible property amenity schemas and secure permissions so tenants cannot alter room pricing or owner listings.',
    solution: 'Created fine-grained JWT role payload tokens verified on both client router guards and server API controllers.'
  },
  {
    id: 'car-rental-webapp',
    slug: 'car-rental-webapp',
    title: 'Car Rental Web Application',
    tagline: 'MERN stack car rental platform with secure authentication, wallet, and booking dashboard',
    category: 'fullstack',
    categoryLabel: 'MERN Stack Projects',
    year: 2025,
    summary: 'A MERN stack car rental platform with booking, wallet, and dashboard features.',
    highlights: [
      'JWT-secured login, password encryption via bcrypt, and protected client/server routes',
      'Wallet balance management system, transaction logging, and real-time booking history',
      'RESTful APIs built, validated, and documented with Express.js, Node.js, and MongoDB'
    ],
    architectureHighlights: [
      'Comprehensive car inventory browsing with filtering by fuel type, transmission, and seating',
      'Atomic wallet balance deductions upon vehicle reservation with conflict resolution',
      'User dashboard displaying active rentals, completed trips, and invoice summaries'
    ],
    impact: 'Complete MERN showcase demonstrating commercial vehicle reservation workflows and user financial balance tracking.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    tags: ['React', 'MERN Stack', 'Node.js', 'MongoDB', 'JWT'],
    featured: false,
    image: '/images/projects/car-rental.png',
    accentColor: '#0284C7',
    githubUrl: 'https://github.com/ayushshinde13/car-rental-webapp',
    links: {
      github: 'https://github.com/ayushshinde13/car-rental-webapp'
    },
    metrics: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Security', value: 'JWT Protected' },
      { label: 'Features', value: 'Wallet & Booking' }
    ],
    description: 'A MERN stack car rental platform with secure authentication, car browsing, booking, wallet management, and a comprehensive user dashboard.',
    overview: 'Engineered as a complete fleet management and customer rental portal, this project covers the entire reservation lifecycle from vehicle search to wallet billing.',
    challenge: 'Preventing double-booking of rental vehicles across overlapping date ranges while ensuring accurate wallet ledger balances.',
    solution: 'Designed MongoDB compound indexes and date-overlap query validations in Express middleware before committing booking records.'
  },

  // SECTION 2: FRONTEND CRAFT
  {
    id: 'ai-resume-analyzer',
    slug: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    tagline: 'Responsive SaaS-style UI with ATS score & job-match chart visualizations',
    category: 'frontend',
    categoryLabel: 'Frontend Craft',
    year: 2025,
    summary: 'A responsive SaaS-style UI for resume analysis with ATS score and job-match visualizations.',
    highlights: [
      'Designed authentication, resume upload, and analytics dashboard workflows in React + TypeScript',
      'Implemented chart-based visual breakdown of ATS score algorithms and keyword matching data',
      'Engineered with Vite and Tailwind CSS for instant load times and responsive glassmorphic cards'
    ],
    architectureHighlights: [
      'Interactive ATS gauge meter showing percentage compatibility',
      'Dynamic chart rendering for keyword extraction and skill-gap identification',
      'Clean modular component architecture with TypeScript strict type-checking'
    ],
    impact: 'Live on Vercel; enables instant candidate resume evaluations with zero UI stutter.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide React'],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SaaS Dashboard'],
    featured: true,
    image: '/images/projects/ai-resume-analyzer.png',
    accentColor: '#8B5CF6',
    liveUrl: 'https://ai-resume-analyzer-livid-nu.vercel.app',
    githubUrl: 'https://github.com/ayushshinde13/Ai-Resume-Analyzer',
    links: {
      live: 'https://ai-resume-analyzer-livid-nu.vercel.app',
      github: 'https://github.com/ayushshinde13/Ai-Resume-Analyzer'
    },
    metrics: [
      { label: 'ATS Score Match', value: '94%' },
      { label: 'Build Bundler', value: 'Vite' },
      { label: 'Lighthouse', value: '99/100' }
    ],
    description: 'A responsive SaaS-style UI for resume analysis, featuring ATS score and job-match visualizations through interactive charts and clean dashboard layouts.',
    overview: 'AI Resume Analyzer solves the frustration job-seekers face when applying through applicant tracking systems. Designed in React, TypeScript, and Tailwind CSS, it visualizes resume match scores and keyword densities with high visual polish.',
    challenge: 'Presenting multi-dimensional resume parsing metrics and ATS criteria without overwhelming the user with dense data tables.',
    solution: 'Designed an intuitive dashboard hierarchy featuring an animated radial gauge for the overall score, paired with categorical bar charts and actionable keyword recommendation pills.'
  },
  {
    id: 'saasflow-landing',
    slug: 'saasflow-landing',
    title: 'SaaSFlow – Modern SaaS Landing Page',
    tagline: 'Startup-grade marketing interface with dark/light themes and custom CSS animations',
    category: 'frontend',
    categoryLabel: 'Frontend Craft',
    year: 2026,
    summary: 'A premium SaaS landing page with dark/light themes, pricing, testimonials, and animations.',
    highlights: [
      'Startup-grade interface with custom CSS animations and Framer Motion micro-interactions',
      'Complete dark/light theme switching with smooth token transitions',
      'Interactive pricing tiers, testimonials slider, accordion FAQ, and animated contact form'
    ],
    architectureHighlights: [
      'Fluid responsiveness tested across mobile, tablet, and ultra-wide displays',
      'Zero layout shifts with pre-calculated skeleton and layout containment',
      'Clean accessible accordion navigation with full keyboard focus support'
    ],
    impact: 'Production-ready showcase template achieving a 99 Lighthouse performance rating.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'UI Design'],
    featured: true,
    image: '/images/projects/saasflow.png',
    accentColor: '#EC4899',
    liveUrl: 'https://saas-landing-page-chi-dun.vercel.app/',
    githubUrl: 'https://github.com/ayushshinde13/saas_landing_page',
    links: {
      live: 'https://saas-landing-page-chi-dun.vercel.app/',
      github: 'https://github.com/ayushshinde13/saas_landing_page'
    },
    metrics: [
      { label: 'Theme Modes', value: 'Dark & Light' },
      { label: 'Animation Speed', value: '60 FPS' },
      { label: 'Performance', value: '99/100' }
    ],
    description: 'A premium SaaS landing page with dark/light themes, pricing plans, testimonials, an accordion FAQ, and an animated contact form.',
    overview: 'SaaSFlow is a modern conversion-focused SaaS storefront designed to showcase state-of-the-art landing page aesthetics, dark/light theme versatility, and smooth spring micro-interactions.',
    challenge: 'Achieving silky 60fps scroll transitions and theme shifts without flickering or heavy bundle dependencies.',
    solution: 'Engineered lightweight CSS custom properties combined with Framer Motion triggers for smooth spring physics and instant theme transitions.'
  },
  {
    id: 'maison-store',
    slug: 'maison-store',
    title: 'Maison Store – Premium E-Commerce Frontend',
    tagline: 'Fully responsive e-commerce platform with 48 products, filtering, wishlist, and cart',
    category: 'frontend',
    categoryLabel: 'Frontend Craft',
    year: 2026,
    summary: 'A fully responsive e-commerce platform with 48 products, filtering, wishlist, and cart.',
    highlights: [
      'Global state management via React Context API for frictionless cart and wishlist operations',
      'Cart and wishlist persistence across sessions using localStorage synchronization',
      'Instant live product search, multi-attribute filtering, and animated product detail pages'
    ],
    architectureHighlights: [
      '48-product rich catalog with real-time category filtering and price sliders',
      'Client-side cart drawer with quantity toggles and subtotal calculations',
      'Wishlist heart animations with persistent storage state'
    ],
    impact: 'Demonstrates enterprise-grade frontend architecture for high-volume modern shopping experiences.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router v6', 'Context API', 'Framer Motion'],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'React Router v6', 'Context API', 'Framer Motion'],
    tags: ['React', 'Vite', 'E-Commerce', 'Context API', 'Tailwind CSS'],
    featured: true,
    image: '/images/projects/maison-store.png',
    accentColor: '#F43F5E',
    liveUrl: 'https://e-commerce-frontend-olive-psi.vercel.app/',
    githubUrl: 'https://github.com/ayushshinde13/E-Commerce-frontend',
    links: {
      live: 'https://e-commerce-frontend-olive-psi.vercel.app/',
      github: 'https://github.com/ayushshinde13/E-Commerce-frontend'
    },
    metrics: [
      { label: 'Products Catalog', value: '48 Items' },
      { label: 'Search Latency', value: '<10ms' },
      { label: 'Persistence', value: 'LocalStorage' }
    ],
    description: 'A fully responsive e-commerce platform with 48 products, advanced filtering, live search, wishlist, cart management, and product detail pages.',
    overview: 'Maison Store was crafted to deliver a luxury shopping experience on the web. It features a complete shopping funnel: catalog filtering, instant search, product detail transitions, cart checkout, and wishlist management.',
    challenge: 'Managing interconnected cart, wishlist, and search filter states without external heavy state libraries.',
    solution: 'Architected modular React Context providers with automatic localStorage hydration and optimistic UI updates.'
  }
];

export const skills: SkillItem[] = [
  // Frontend & Creative Tech
  { name: 'React.js & Next.js', category: 'Frontend & Motion', proficiency: 95, experienceYears: '3+ yrs', featured: true, description: 'Component architecture, Hooks, Next.js 16/App Router, Context API, SSR & SSG' },
  { name: 'TypeScript & JavaScript (ES6+)', category: 'Languages & Runtimes', proficiency: 94, experienceYears: '3+ yrs', featured: true, description: 'Strict typing, async/await, closures, interfaces, and modern ESNext features' },
  { name: 'Tailwind CSS & Modern CSS', category: 'Frontend & Motion', proficiency: 95, experienceYears: '3+ yrs', featured: true, description: 'Responsive design, custom design tokens, glassmorphism, flexbox & grid' },
  { name: 'Vite & Frontend Tooling', category: 'Frontend & Motion', proficiency: 92, experienceYears: '2+ yrs', featured: true, description: 'Fast HMR, optimized bundle chunking, and environment configs' },
  { name: 'Redux (basics) & State Management', category: 'Frontend & Motion', proficiency: 86, experienceYears: '2+ yrs', featured: false, description: 'Redux store configuration, actions, reducers, and global state hydration' },
  { name: 'Web Audio API & WebAssembly', category: 'Frontend & Motion', proficiency: 90, experienceYears: '1.5+ yrs', featured: true, description: 'Client-side audio manipulation, neural stem separation, and WASM media pipelines' },
  { name: 'Framer Motion & GSAP', category: 'Frontend & Motion', proficiency: 88, experienceYears: '2+ yrs', featured: true, description: 'Scroll triggers, layout animations, spring transitions, and interactive physics' },
  { name: 'HTML5 Semantic & CSS3', category: 'Frontend & Motion', proficiency: 96, experienceYears: '3+ yrs', featured: false, description: 'Semantic document outlines, responsive layouts, accessible forms, and CSS animations' },

  // Backend & Databases
  { name: 'Node.js & Express.js', category: 'Backend & Cloud', proficiency: 90, experienceYears: '2+ yrs', featured: true, description: 'RESTful API architecture, middleware pipelines, error handling, and controllers' },
  { name: 'REST APIs & JWT Authentication', category: 'Backend & Cloud', proficiency: 92, experienceYears: '2+ yrs', featured: true, description: 'Token lifecycle, bcrypt password hashing, auth guards, and protected routes' },
  { name: 'MongoDB & Mongoose', category: 'Backend & Cloud', proficiency: 88, experienceYears: '2+ yrs', featured: true, description: 'Schema modeling, validation, aggregation pipelines, and indexing' },
  { name: 'Socket.IO & WebSockets', category: 'Backend & Cloud', proficiency: 86, experienceYears: '2+ yrs', featured: true, description: 'Bi-directional real-time chat, room broadcasting, and live order tracking' },
  { name: 'SQL & Relational DBs', category: 'Languages & Runtimes', proficiency: 82, experienceYears: '2+ yrs', featured: false, description: 'Relational schema design, queries, joins, and data integrity constraints' },
  { name: 'Python', category: 'Languages & Runtimes', proficiency: 82, experienceYears: '2+ yrs', featured: false, description: 'Data structures, backend automation, scripting, and algorithmic problem solving' },

  // Tools, AI & CS Fundamentals
  { name: 'Git & GitHub', category: 'DevOps & Tooling', proficiency: 94, experienceYears: '3+ yrs', featured: true, description: 'Version control, branch workflows, pull requests, CI/CD, and team collaboration' },
  { name: 'Postman & API Testing', category: 'DevOps & Tooling', proficiency: 90, experienceYears: '2+ yrs', featured: true, description: 'API endpoint validation, mock servers, automated test collections, and headers' },
  { name: 'AI Tools (Claude, Cursor, Copilot, ChatGPT)', category: 'DevOps & Tooling', proficiency: 95, experienceYears: '2+ yrs', featured: true, description: 'Claude, Cursor, GitHub Copilot, ChatGPT & OpenAI Codex for accelerated development' },
  { name: 'CS Fundamentals (DSA, OOPs, DBMS, OS)', category: 'DevOps & Tooling', proficiency: 88, experienceYears: '3+ yrs', featured: false, description: 'Data Structures, Algorithms, OOP principles, Database Management, and Operating Systems' }
];

export const skillCategories: { id: SkillCategory | 'All'; label: string }[] = [
  { id: 'All', label: 'All Disciplines' },
  { id: 'Frontend & Motion', label: 'Frontend & Creative' },
  { id: 'Backend & Cloud', label: 'Backend & Databases' },
  { id: 'Languages & Runtimes', label: 'Languages' },
  { id: 'DevOps & Tooling', label: 'Tools & Fundamentals' },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer',
    company: 'Hindustaan Innovations Private Limited',
    status: 'Current',
    current: true,
    location: 'Raipur, India',
    period: 'Jul 2026 – Present',
    description: 'Working as a Full Stack Developer, building and maintaining frontend and backend features for company products, real-time messaging ecosystems, and project tracking platforms.',
    bulletPoints: [
      'Created the food delivery landing page (Bhukkadh) and rider app portfolio (Ghumakkadh).',
      'Working as a Full Stack Developer, building and maintaining frontend and backend features for company products.',
      'Built a real-time chat application (Miracal & Miracal Business), implementing live messaging functionality.',
      'Developed a Project OS platform for monitoring work and tracking project progress.'
    ],
    techTags: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Socket.IO', 'Tailwind CSS', 'REST APIs', 'MongoDB'],
    liveProducts: [
      {
        name: 'Bhukkadh',
        url: 'https://bhukkadh.hindustaan.in/',
        category: 'Food Delivery Platform',
        description: 'Online food delivery & restaurant ordering platform'
      },
      {
        name: 'Ghumakkadh',
        url: 'https://ghumakkadh.hindustaan.in/',
        category: 'Rides & Mobility Platform',
        description: 'On-demand bike, auto & cab ride booking platform'
      },
      {
        name: 'Miracal',
        url: 'https://miracal.hindustaan.tech/',
        category: 'Real-Time Chat App',
        description: 'Instant messaging & WebSocket communication platform'
      },
      {
        name: 'Miracal Web App',
        url: 'https://chat.hindustaan.tech/signin',
        category: 'Live Chat App & Portal',
        description: 'Real-time web chat client with QR code & phone login'
      },
      {
        name: 'Miracal Business',
        url: 'https://miracalbussiness.hindustaan.tech/',
        category: 'Enterprise Communications',
        description: 'Business communication & team messaging solution'
      }
    ]
  },
  {
    id: 'exp-2',
    role: 'Full Stack & MERN Developer (Independent Projects)',
    company: 'Self-Initiated & Open Source',
    status: 'Production Releases',
    current: false,
    location: 'Raipur, India',
    period: '2024 — Present',
    description: 'Architecting and deploying end-to-end full stack web applications, browser creative tools, and scalable MERN systems.',
    bulletPoints: [
      'Engineered Edito, a 100% client-side browser creative suite with 57+ routes covering audio, video, and image tools using Web Audio API and WebAssembly',
      'Built and deployed Taste Pilot, a full-stack food delivery platform with Razorpay payments and Socket.IO real-time tracking on Vercel',
      'Developed Room Finder, a multi-user MERN accommodation discovery and booking system with JWT-based role permissions',
      'Developed AI Resume Analyzer with interactive ATS score chart visualizations in React & TypeScript'
    ],
    techTags: ['Next.js 16', 'React 19', 'TypeScript', 'WebAssembly', 'Web Audio API', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay']
  }
];

export const experiences = experience;

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Engineering Lead',
    role: 'Product Division',
    company: 'Hindustaan Innovations',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    highlight: 'Tremendous ownership and full-stack execution speed.',
    content: 'Ayush consistently delivers clean, high-performance code across both frontend and backend. From our real-time chat feature to the internal Project OS, he has shown great technical maturity, fast turnaround times, and attention to detail.',
    rating: 5,
    linkedIn: 'https://linkedin.com'
  },
  {
    id: 'test-2',
    name: 'Senior Full Stack Colleague',
    role: 'Core Systems',
    company: 'Tech Community',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    highlight: 'Ships real production apps that actually work.',
    content: 'What sets Ayush apart is that he doesn’t just build toy demos — his projects have working auth, live payment flows, 100% client-side privacy tools, and clean responsive layouts that look great on any device.',
    rating: 5,
    linkedIn: 'https://linkedin.com'
  }
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];
