import { Project } from '@/types/project';
import { SkillCategory, SkillItem } from '@/types/skill';
import { Testimonial } from '@/types/testimonial';
import { ExperienceEntry } from '@/types/experience';

export const personalInfo = {
  name: 'Ayush Kumar Shinde',
  firstName: 'Ayush',
  lastName: 'Shinde',
  initials: 'AKS',
  title: 'Full Stack Developer (MERN, Next.js, TypeScript)',
  tagline:
    'Full Stack Developer building production web apps, real-time systems (Socket.IO, WebRTC), admin dashboards, and AI voice agents.',
  shortBio:
    'Full Stack Developer (MERN, Next.js, TypeScript) working full-time on production web apps, real-time systems (Socket.IO, WebRTC), and admin dashboards, with hands-on AI integration (LLM APIs, AI voice agents using Gemini, Deepgram, and Murf Falcon).',
  detailedBio: [
    'I am a Full Stack Developer working full-time at Hindustaan Innovations Private Limited, where I build and maintain end-to-end production products — including Hindustaan Chat (Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Node.js, Socket.IO, WebRTC, Mediasoup) with JWT & QR-code authentication, E2EE, and Playwright tests, React Native web & full-stack apps for Onstay Partner and Onstay with complete admin panels, a Project OS platform & admin panel, Bhukkadh & Ghumakkadh portfolios, and SEO/AEO/AIO/GEO optimizations.',
    'Outside of my full-time role, I build and deploy full-stack and AI-powered systems end-to-end: Sadie (a multilingual AI voice agent built with LiveKit Agents, Deepgram Nova-3, Google Gemini tool calling, Murf Falcon TTS, Docker, and Railway), Taste Pilot (Next.js, MERN, Socket.IO, Razorpay), Room Finder (multi-user MERN booking system), and Edito (a privacy-first creative suite with 57+ routes, client-side WebAudio/WebAssembly/WebGPU processing, and an Express.js + MongoDB backend). Experienced in deploying responsive apps with Render, Netlify, Railway, and Vercel.'
  ],
  location: 'Raipur, Chhattisgarh, India (Open to Remote Globally)',
  timezone: 'Asia/Kolkata (GMT+5:30)',
  email: 'ayushshinde225@gmail.com',
  phone: '+91 74705 25135',
  availableForHire: true,
  availabilityText: 'Full Stack Developer • MERN, Next.js & AI',
  resumeUrl: '/resume.pdf?v=20261221',
  siteUrl: 'https://ayush-sites.vercel.app',
  socials: {
    github: 'https://github.com/ayushshinde13',
    linkedin: 'https://www.linkedin.com/in/ayush-shinde--',
    twitter: 'https://x.com/ayushcodes',
    site: 'https://ayush-sites.vercel.app',
    email: 'mailto:ayushshinde225@gmail.com',
  },
  stats: [
    { label: 'Full-Stack Apps Shipped', value: '5+', numeric: 5 },
    { label: 'B.Tech CSE CGPA', value: '7.3', numeric: 7.3 },
    { label: 'Creative Suite Routes', value: '57+', numeric: 57 },
    { label: 'Voice & Real-Time', value: 'AI + WebRTC', numeric: 100 },
  ],
  principles: [
    {
      number: '01',
      title: 'End-to-End Full-Stack Architecture',
      description:
        'Designing scalable Node.js, Express.js, Flask, and Next.js systems backed by MongoDB, PostgreSQL, MySQL, and clean REST APIs.'
    },
    {
      number: '02',
      title: 'Real-Time Systems & AI Voice Agents',
      description:
        'Engineering low-latency Socket.IO, WebRTC, and Mediasoup communication pipelines alongside multilingual AI voice agents with Gemini, Deepgram, LiveKit, and Murf Falcon.'
    },
    {
      number: '03',
      title: 'Security, SEO & Production Delivery',
      description:
        'Implementing JWT, bcrypt, E2EE, rate limiting, admin panels, Playwright E2E tests, and SEO/AEO/AIO/GEO optimization deployed across Vercel, Railway, Render, and Netlify.'
    }
  ],
  education: [
    {
      degree: 'B.Tech — Computer Science & Engineering',
      institution: 'SSIPMT, Raipur (CSVTU Affiliated, AICTE Approved) — First Division',
      period: '2022 – 2026',
      grade: 'CGPA: 7.3 / 10',
      description:
        'Graduated with a B.Tech (CSE) degree in First Division from Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai. Focused on full-stack engineering, databases, DSA, OOPs, DBMS, and Operating Systems.'
    },
    {
      degree: 'Higher Secondary (Class XII) & High School (Class X)',
      institution: 'Bharat Mata Higher Secondary School, Tatibandh, Raipur',
      period: '2018 – 2021',
      grade: 'Class XII (2020–21) • Class X (2018–19)',
      description:
        'Completed Higher Secondary (2020–2021) and High School (2018–2019) education with a strong academic foundation in Science and Mathematics.'
    }
  ],
  achievements: [
    {
      id: 'ach-1',
      title: '10-Day Bharat Voice Agent Program — Voice for Bharat Challenge 2026',
      organization: 'Murf AI',
      description:
        'Participated in the 10-day Bharat Voice Agent program (Voice for Bharat Challenge 2026) organized by Murf AI, building multilingual AI voice agent Sadie with LiveKit, Deepgram, Gemini, and Murf Falcon.',
      badge: 'AI Voice Certification'
    },
    {
      id: 'ach-2',
      title: '3rd Prize — Arduino Project Competition',
      organization: 'Engineering Innovation Contest',
      description:
        'Secured 3rd Prize in an Arduino project competition showcasing embedded microcontrollers and automation engineering.',
      badge: 'Hardware & IoT'
    },
    {
      id: 'ach-3',
      title: '1st Prize — Group Song, CSVTU Youth Festival',
      organization: 'CSVTU Annual Youth Festival',
      description:
        'Won 1st Prize in Group Song at the CSVTU Youth Festival alongside inter-college team performances.',
      badge: 'Cultural Excellence'
    },
    {
      id: 'ach-4',
      title: "NSS 'B' Certificate",
      organization: 'National Service Scheme (NSS)',
      description:
        "Earned the NSS 'B' Certificate for dedicated community service, leadership, and social development initiatives.",
      badge: 'Leadership & Service'
    }
  ],
  interests: [
    'Full-Stack Architecture',
    'AI Voice Agents & LLMs',
    'Real-Time WebRTC & Socket.IO',
    'System Design & Problem Solving'
  ]
};

export const achievements = personalInfo.achievements;
export const interests = personalInfo.interests;

export const projects: Project[] = [
  {
    id: 'sahayak',
    slug: 'sahayak',
    title: "Sahayak — India's Voice Assistant",
    tagline:
      '"Boliye. Kaam Ho Jayega." Voice-first accessibility web app for senior citizens and persons with disabilities in Hindi & English',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Voice AI',
    year: 2026,
    summary:
      "A voice-first accessibility web application built for senior citizens and persons with disabilities across India, supporting natural Hindi and English commands for cab booking, bill payments, family calls, medicine reminders, medicine reordering, and emergency SOS alerts with explicit confirmation flows.",
    highlights: [
      'Built Sahayak ("Boliye. Kaam Ho Jayega." / "Har Ghar Sahayak"), a voice-first full-stack web assistant tailored for senior citizens and persons with disabilities across India with natural Hindi and English voice interaction',
      'Designed accessible Tap or Speak task flows with zero auth or typing barriers covering 6 core tasks: cab booking (fare preview ~₹180), utility bill payments, fuzzy-matched family calling, daily medicine reminders, medicine reordering, and emergency SOS alerts with live location sharing',
      'Engineered an Express.js + TypeScript + MongoDB backend with Zod validation, Helmet, CORS, rate limiting, TTL pending-action indexes, ActionLog auditing, and atomic double-safeguard confirmation ("Yes" / "Haan") plus automatic client-side NLU fallback',
      'Added multi-step conversational state feedback (Listening, Thinking/Understanding, Confirm/Cancel, Done) and unit/integration tests covering yes/no helpers, Hindi/English detection, fuzzy contact matching, atomic double-confirm, and TTL expiration'
    ],
    architectureHighlights: [
      'Atomic server-enforced double safeguard: no financial, booking, calling, reminder, order, or SOS action executes without an explicit spoken or tapped "Yes" / "Haan" confirmation',
      'MongoDB Atlas persistence with TTL indexes for expiring pending confirmations and full ActionLog auditing across /app, /settings, and /history routes',
      'Resilient full-stack architecture pairing a Next.js + TypeScript + Framer Motion client with an Express + Zod + Mongoose API and seamless client-side NLU fallback if offline'
    ],
    impact:
      'Live on Vercel (gravity-falls-bice.vercel.app); delivers inclusive, zero-friction voice assistance in Hindi and English with safe confirmation guardrails.',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Zod', 'Tailwind CSS', 'Framer Motion'],
    techStack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Zod',
      'Helmet',
      'Tailwind CSS',
      'Framer Motion'
    ],
    tags: ['Voice AI', 'Accessibility', 'Hindi & English', 'Next.js', 'Express.js', 'MongoDB', 'TypeScript'],
    featured: true,
    image: '/images/projects/sahayak.png',
    accentColor: '#10B981',
    liveUrl: 'https://gravity-falls-bice.vercel.app/',
    links: {
      live: 'https://gravity-falls-bice.vercel.app/'
    },
    metrics: [
      { label: 'Languages', value: 'Hindi + English' },
      { label: 'Core Voice Flows', value: '6 Tasks' },
      { label: 'Safety Model', value: 'Atomic Confirm' }
    ],
    description:
      "Sahayak (India's Voice Assistant) is a voice-first accessibility web application built for senior citizens and persons with disabilities across India, enabling hands-free Hindi and English task execution with explicit double-safeguard confirmations.",
    overview:
      'Built around "Boliye. Kaam Ho Jayega." and "Your Voice. Your Support.", Sahayak removes login walls and typing friction so senior citizens and persons with disabilities across India can complete everyday tasks through natural Hindi or English speech or large high-contrast Tap-or-Speak tiles across /, /app, /settings, and /history.',
    challenge:
      'Preventing accidental high-stakes actions (payments, cab bookings, calls, and emergency SOS alerts) during voice recognition while keeping the UI effortless for non-technical users.',
    solution:
      'Implemented multi-step state feedback (Listening → Thinking → Confirm/Cancel → Done) backed by MongoDB TTL pending actions, atomic server-side Yes/Haan confirmation checks, Zod validation, ActionLog auditing, and an offline-resilient client-side NLU fallback.'
  },
  {
    id: 'taste-pilot',
    slug: 'taste-pilot',
    title: 'Taste Pilot | Full-Stack Food Ordering Platform',
    tagline: 'Full-stack food ordering platform with cart management, Socket.IO order tracking, JWT auth, and Razorpay payments',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Projects',
    year: 2025,
    summary:
      'A full-stack food ordering platform with cart management, Razorpay payment integration, real-time order tracking via Socket.IO, and JWT/bcrypt security.',
    highlights: [
      'Built a food ordering platform with cart management and Razorpay payment integration',
      'Implemented real-time order tracking using Socket.IO with a Next.js and TypeScript frontend',
      'Secured the app with JWT, bcrypt, and protected API routes',
      'Live and deployed on Vercel with MongoDB cloud database connectivity'
    ],
    architectureHighlights: [
      'Event-driven order lifecycle updates broadcasting live kitchen-to-doorstep milestones via Socket.IO',
      'MongoDB Mongoose schemas for users, restaurants, menu items, orders, and payment receipts',
      'Express.js & Node.js API architecture handling cart validation, bcrypt auth, and Razorpay payment verification'
    ],
    impact: 'Live on Vercel; processes end-to-end ordering flows with real-time Socket.IO tracking and Razorpay checkout.',
    stack: ['Next.js', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay'],
    techStack: ['Next.js', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Razorpay', 'JWT', 'bcrypt'],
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
      { label: 'Security', value: 'JWT + bcrypt' }
    ],
    description:
      'A full-stack food ordering platform with cart management, Razorpay payment integration, real-time order tracking using Socket.IO, and JWT + bcrypt protected API routes.',
    overview:
      'Taste Pilot implements the end-to-end workflow of a modern food delivery platform: restaurant discovery, cart state management, Razorpay payments, and live Socket.IO order status synchronization.',
    challenge:
      'Synchronizing real-time order state between connected clients while enforcing transactional payment verification and protected routes.',
    solution:
      'Integrated Socket.IO event channels per order alongside Razorpay verification, bcrypt password hashing, and JWT-guarded Express.js routes.'
  },
  {
    id: 'room-finder',
    slug: 'room-finder',
    title: 'Room Finder Application | MERN Stack',
    tagline: 'Multi-user MERN stack application with role-based booking management for users and owners',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Projects',
    year: 2025,
    summary:
      'A multi-user MERN application with role-based booking management for users and owners, JWT authentication, Express.js REST APIs, and MongoDB persistence.',
    highlights: [
      'Built a multi-user MERN application with role-based booking management for users and owners',
      'Implemented JWT authentication and RESTful APIs with Express.js and MongoDB',
      'Built a responsive UI with Tailwind CSS for room discovery and reservation management'
    ],
    architectureHighlights: [
      'Role-based middleware guards separating tenant booking flows from property owner inventory controls',
      'Structured MongoDB models and Express REST endpoints for listings, availability, and booking states',
      'Responsive Tailwind CSS accommodation interface across desktop and mobile viewports'
    ],
    impact: 'Live on Vercel; enables property owners to manage listings and tenants to book rooms with role-based access control.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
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
      { label: 'Access Control', value: 'Role-Based JWT' },
      { label: 'Backend', value: 'Express + MongoDB' },
      { label: 'API Style', value: 'RESTful' }
    ],
    description:
      'A multi-user MERN stack application with role-based booking management for users and owners, JWT authentication, and Express.js + MongoDB REST APIs.',
    overview:
      'Room Finder streamlines accommodation discovery and reservation workflows by separating tenant search and booking from owner property management through JWT role permissions.',
    challenge:
      'Enforcing strict authorization boundaries between user and owner actions across shared booking resources.',
    solution:
      'Implemented role-scoped JWT verification middleware in Express.js paired with MongoDB ownership checks on every mutation endpoint.'
  },
  {
    id: 'edito',
    slug: 'edito',
    title: 'Edito | Privacy-First Browser-Based Creative Suite',
    tagline: 'Full-stack creative suite with 57+ routes, 100% client-side WASM/WebGPU processing, and Express.js + MongoDB backend',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Projects',
    year: 2026,
    summary:
      'Built a creative suite with 57+ routes for audio, video, and image tools including AI stem separation, vocal remover, watermark and background removal, backed by Express.js and MongoDB.',
    highlights: [
      'Built a creative suite with 57+ routes for audio, video, and image tools, including AI stem separation, vocal remover, watermark and background removal',
      'Engineered 100% client-side processing (Web Audio API, WebAssembly, Canvas, MediaRecorder) so user media never leaves the device; used lamejs, fflate, idb, and IndexedDB',
      'Built an Express.js backend with JWT auth guards, rate limiting, and an automated API test suite; added in-memory ZIP export with fflate'
    ],
    architectureHighlights: [
      'Client-side media engine using Web Audio API, WebAssembly, WebGPU, Canvas/WebGL, MediaRecorder, lamejs, and IndexedDB (idb)',
      'Express.js + MongoDB backend with JWT auth guards, request rate limiting, and automated API testing',
      'In-memory ZIP packaging and export via fflate with zero server upload latency'
    ],
    impact: 'Live on Vercel; delivers 57+ media tools with complete local privacy and an authenticated Express.js API layer.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'WebAssembly', 'WebGPU', 'Canvas/WebGL', 'Express.js', 'MongoDB'],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'WebAssembly', 'WebGPU', 'Canvas/WebGL', 'Express.js', 'MongoDB', 'lamejs', 'fflate', 'idb', 'IndexedDB', 'JWT'],
    tags: ['Next.js 16', 'React 19', 'WebAssembly', 'WebGPU', 'Web Audio API', 'Express.js', 'MongoDB'],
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
      { label: 'Media Processing', value: '100% Client-Side' },
      { label: 'Backend API', value: 'Express + MongoDB' }
    ],
    description:
      'A privacy-first creative suite with 57+ routes for audio, video, and image processing using Web Audio API, WebAssembly, WebGPU, and Canvas/WebGL alongside an Express.js and MongoDB backend.',
    overview:
      'Edito eliminates cloud upload bottlenecks and privacy risks by running heavy audio, video, and image transformations locally in the browser using WebAssembly, Web Audio API, WebGPU, lamejs, fflate, and IndexedDB, backed by a hardened Express.js + MongoDB API.',
    challenge:
      'Running AI stem separation, vocal removal, and batch media exports smoothly in the browser while securing backend APIs with rate limiting and automated tests.',
    solution:
      'Combined client-side WebAssembly/Web Audio pipelines and IndexedDB persistence (idb) with an Express.js backend featuring JWT guards, rate limiting, fflate ZIP export, and automated API tests.'
  },
  {
    id: 'car-rental-webapp',
    slug: 'car-rental-webapp',
    title: 'Car Rental Web Application | MERN Stack',
    tagline: 'MERN stack car rental platform with secure JWT authentication, wallet ledger, and booking dashboard',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Projects',
    year: 2025,
    summary: 'A MERN stack car rental platform with booking, wallet balance management, and user dashboard features.',
    highlights: [
      'JWT-secured login, password encryption via bcrypt, and protected client/server routes',
      'Wallet balance management system, transaction logging, and real-time booking history',
      'RESTful APIs built, validated, and documented with Express.js, Node.js, and MongoDB'
    ],
    architectureHighlights: [
      'Fleet inventory filtering by fuel type, transmission, and seating capacity',
      'Atomic wallet balance deductions upon vehicle reservation with date-overlap validation',
      'User dashboard displaying active rentals, completed trips, and transaction logs'
    ],
    impact: 'End-to-end MERN showcase demonstrating fleet reservation workflows and transactional wallet tracking.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt', 'REST APIs'],
    tags: ['React.js', 'MERN Stack', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    featured: false,
    image: '/images/projects/car-rental.png',
    accentColor: '#0284C7',
    githubUrl: 'https://github.com/ayushshinde13/car-rental-webapp',
    links: {
      github: 'https://github.com/ayushshinde13/car-rental-webapp'
    },
    metrics: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Security', value: 'JWT + bcrypt' },
      { label: 'Features', value: 'Wallet & Booking' }
    ],
    description:
      'A MERN stack car rental platform with secure JWT authentication, car browsing, booking, wallet management, and a user dashboard.',
    overview:
      'Engineered as a complete fleet reservation portal covering vehicle search, date-conflict prevention, wallet billing, and booking management.',
    challenge:
      'Preventing double-booking of rental vehicles across overlapping date ranges while keeping wallet ledger balances consistent.',
    solution:
      'Designed MongoDB compound indexes and date-overlap query validations in Express middleware before committing booking records.'
  }
];

export const skills: SkillItem[] = [
  // Backend & Databases
  {
    name: 'Node.js & Express.js',
    category: 'Backend & Databases',
    proficiency: 92,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Production REST APIs, middleware pipelines, rate limiting, and controller architecture'
  },
  {
    name: 'Flask & Python Backends',
    category: 'Backend & Databases',
    proficiency: 84,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Lightweight Python backend services, API integrations, and AI agent worker backends'
  },
  {
    name: 'REST APIs & JWT Authentication',
    category: 'Backend & Databases',
    proficiency: 93,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'JWT & QR-code authentication, bcrypt hashing, E2EE patterns, and role-based access guards'
  },
  {
    name: 'Socket.IO (WebSockets)',
    category: 'Backend & Databases',
    proficiency: 90,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Bidirectional real-time chat, live order tracking, room broadcasting, and event sync'
  },
  {
    name: 'MongoDB & Mongoose',
    category: 'Backend & Databases',
    proficiency: 90,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Document schema modeling, indexing, aggregation pipelines, and cloud cluster management'
  },
  {
    name: 'PostgreSQL, MySQL, SQLite & SQL',
    category: 'Backend & Databases',
    proficiency: 86,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Relational database modeling, joins, constraints, and production query optimization'
  },

  // AI & Voice
  {
    name: 'Google Gemini & Ollama',
    category: 'AI & Voice',
    proficiency: 90,
    experienceYears: '1.5+ yrs',
    featured: true,
    description: 'LLM & AI API integration, function/tool calling, and local & cloud inference workflows'
  },
  {
    name: 'LiveKit, Deepgram & Murf Falcon',
    category: 'AI & Voice',
    proficiency: 88,
    experienceYears: '1+ yr',
    featured: true,
    description: 'Multilingual AI voice agents combining Deepgram Nova-3 STT, LiveKit Agents, and Murf Falcon TTS'
  },
  {
    name: 'AI Voice Agents & LLM Integration',
    category: 'AI & Voice',
    proficiency: 89,
    experienceYears: '1.5+ yrs',
    featured: true,
    description: 'End-to-end conversational voice pipelines, real-time streaming audio, and tool-use orchestration'
  },

  // Real-Time & Media
  {
    name: 'WebRTC & Mediasoup',
    category: 'Real-Time & Media',
    proficiency: 86,
    experienceYears: '1+ yr',
    featured: true,
    description: 'Real-time peer/SFU audio-video streaming and encrypted messaging transport in production chat'
  },
  {
    name: 'Web Audio API & WebAssembly',
    category: 'Real-Time & Media',
    proficiency: 90,
    experienceYears: '1.5+ yrs',
    featured: true,
    description: '100% client-side media pipelines, AI stem separation, vocal removal, and MediaRecorder processing'
  },
  {
    name: 'WebGPU, Canvas API & WebGL',
    category: 'Real-Time & Media',
    proficiency: 86,
    experienceYears: '1.5+ yrs',
    featured: true,
    description: 'Hardware-accelerated browser rendering, watermark/background removal, and creative tooling'
  },

  // Frontend & Mobile
  {
    name: 'React.js, Next.js & React Native',
    category: 'Frontend & Mobile',
    proficiency: 95,
    experienceYears: '3+ yrs',
    featured: true,
    description: 'Next.js 16 App Router, React 19, SSR/SSG, React Native web apps, and full-stack dashboards'
  },
  {
    name: 'Tailwind CSS, shadcn/ui & Radix UI',
    category: 'Frontend & Mobile',
    proficiency: 95,
    experienceYears: '3+ yrs',
    featured: true,
    description: 'Tailwind CSS v4, accessible Radix UI primitives, shadcn/ui admin panels, and responsive design'
  },
  {
    name: 'Redux, Framer Motion, GSAP & Vite',
    category: 'Frontend & Mobile',
    proficiency: 88,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Predictable global state with Redux, kinetic animations, and high-speed Vite builds'
  },

  // Languages
  {
    name: 'JavaScript (ES6+) & TypeScript',
    category: 'Languages',
    proficiency: 94,
    experienceYears: '3+ yrs',
    featured: true,
    description: 'End-to-end strict TypeScript across Next.js frontends, Node.js/Express APIs, and Socket.IO'
  },
  {
    name: 'Python & SQL',
    category: 'Languages',
    proficiency: 85,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Python backend workers, LiveKit AI agents, Flask services, and relational SQL querying'
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Languages',
    proficiency: 95,
    experienceYears: '3+ yrs',
    featured: false,
    description: 'Semantic HTML5 architecture, modern CSS3 layouts, and accessible form workflows'
  },

  // Tools & CS Core
  {
    name: 'Admin Panels, Razorpay, bcrypt & E2EE',
    category: 'Tools & CS Core',
    proficiency: 90,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Full-stack admin dashboards, Razorpay payment gateways, bcrypt hashing, and E2EE chat security'
  },
  {
    name: 'SEO (AEO/AIO/GEO) & Cloud Deployments',
    category: 'Tools & CS Core',
    proficiency: 90,
    experienceYears: '2+ yrs',
    featured: true,
    description: 'Meta tags, JSON-LD, OpenGraph, Playwright E2E, Docker, Render, Netlify, Railway & Vercel'
  },
  {
    name: 'Git, GitHub & Postman',
    category: 'Tools & CS Core',
    proficiency: 93,
    experienceYears: '3+ yrs',
    featured: true,
    description: 'Git workflows, pull requests, automated API testing suites, and Postman collections'
  },
  {
    name: 'CS Fundamentals (DSA, OOPs, DBMS, OS)',
    category: 'Tools & CS Core',
    proficiency: 88,
    experienceYears: '3+ yrs',
    featured: false,
    description: 'Data Structures & Algorithms, Object-Oriented Programming, DBMS, and Operating Systems'
  }
];

export const skillCategories: { id: SkillCategory | 'All'; label: string }[] = [
  { id: 'All', label: 'All Disciplines' },
  { id: 'Backend & Databases', label: 'Backend & Databases' },
  { id: 'AI & Voice', label: 'AI & Voice' },
  { id: 'Real-Time & Media', label: 'Real-Time & Media' },
  { id: 'Frontend & Mobile', label: 'Frontend & Mobile' },
  { id: 'Languages', label: 'Languages' },
  { id: 'Tools & CS Core', label: 'Other & CS Core' },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer (Full-time)',
    company: 'Hindustaan Innovations Private Limited',
    status: 'Current',
    current: true,
    location: 'Raipur, India',
    period: 'Jul 2026 – Present',
    description:
      'Working full-time as a Full Stack Developer on production web apps, real-time communication systems, React Native web apps, admin panels, and SEO-optimized company platforms.',
    bulletPoints: [
      'Built Hindustaan Chat, a real-time chat app (Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Node.js, Socket.IO, WebRTC, Mediasoup) with JWT and QR-code authentication, E2EE and Playwright tests.',
      'Developed the Bhukkadh (food) and Ghumakkadh (travel) app portfolios and landing pages, plus a food delivery landing page and rider app portfolio.',
      'Developed a React Native web app for Onstay Partner and a full-stack Onstay project with a complete admin panel; also built a Project OS admin panel with shadcn components.',
      'Implemented SEO, AEO, AIO and GEO (meta tags, JSON-LD, OpenGraph, structured content, performance tuning) across company websites.',
      'Maintained frontend and backend features and integrated REST APIs; built a Project OS platform to monitor work and track project progress.'
    ],
    techTags: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Socket.IO',
      'React Native',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Redux',
      'MongoDB',
      'SQL',
      'PostgreSQL',
      'WebRTC',
      'Mediasoup',
      'shadcn/ui',
      'Playwright'
    ],
    liveProducts: [
      {
        name: 'Bhukkadh',
        url: 'https://bhukkadh.hindustaan.in/',
        category: 'Food Delivery Platform',
        description: 'Food delivery app portfolio & landing page'
      },
      {
        name: 'Ghumakkadh',
        url: 'https://ghumakkadh.hindustaan.in/',
        category: 'Travel & Mobility Platform',
        description: 'Travel & rider app portfolio and landing page'
      },
      {
        name: 'Hindustaan Chat',
        url: 'https://chat.hindustaan.tech/signin',
        category: 'Real-Time Chat & WebRTC App',
        description: 'Real-time chat app with JWT & QR-code login and E2EE'
      },
      {
        name: 'Miracal',
        url: 'https://miracal.hindustaan.tech/',
        category: 'Messaging Showcase',
        description: 'Instant messaging & WebSocket communication platform'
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
    role: 'Full Stack & AI Developer (Independent Systems)',
    company: 'Self-Initiated & Open Source',
    status: 'Production Releases',
    current: false,
    location: 'Raipur, India',
    period: '2024 – Present',
    description:
      'Architecting and deploying end-to-end full-stack applications, AI voice agents, and privacy-first browser media platforms across Vercel, Railway, Render, and Netlify.',
    bulletPoints: [
      'Built Sahayak ("Boliye. Kaam Ho Jayega."), a pan-India Hindi & English voice-first accessibility web app for senior citizens and persons with disabilities using Next.js, TypeScript, Express.js, MongoDB, Zod, and atomic double-safeguard confirmations.',
      'Built Sadie, a multilingual AI voice agent (Deepgram Nova-3 STT, Google Gemini LLM with tool calling, Murf Falcon TTS) using LiveKit Agents and a Next.js dashboard, deployed with Docker on Railway.',
      'Built Taste Pilot, a full-stack food ordering platform with Next.js, TypeScript, Express.js, MongoDB, Socket.IO real-time order tracking, Razorpay payments, and JWT + bcrypt security.',
      'Engineered Edito, a 57+ route creative suite with 100% client-side WebAudio/WebAssembly/WebGPU processing and an Express.js + MongoDB backend with JWT guards, rate limiting, and automated API tests.',
      'Developed Room Finder, a multi-user MERN accommodation booking platform with role-based JWT access control for users and owners.'
    ],
    techTags: [
      'Next.js 16',
      'TypeScript',
      'Python',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'LiveKit Agents',
      'Google Gemini',
      'Deepgram',
      'Murf Falcon',
      'Docker',
      'Razorpay'
    ]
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
    content:
      'Ayush consistently delivers clean, high-performance code across both frontend and backend. From Hindustaan Chat with WebRTC and Socket.IO to our Project OS and Onstay admin panels, he shows strong technical maturity and fast turnaround.',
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
    content:
      'What sets Ayush apart is that he builds complete systems end-to-end — working JWT/bcrypt auth, live Razorpay payments, real-time WebSockets, multilingual AI voice agents, and hardened Express APIs.',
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
