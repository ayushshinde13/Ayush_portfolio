import { Metadata } from 'next';
import { personalInfo } from '@/data/portfolio';
import { Project } from '@/types/project';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || personalInfo.siteUrl;

export const DEFAULT_TITLE = 'Ayush Kumar Shinde — Full Stack Developer | MERN & AI';
export const DEFAULT_DESCRIPTION =
  'Full Stack Developer (MERN, Next.js, TypeScript) building real-time Socket.IO & WebRTC apps, admin dashboards, and AI voice agents in Raipur, India.';

export function generatePortfolioMetadata({
  title,
  description,
  path = '',
  image,
  type = 'website',
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'profile' | 'article';
}): Metadata {
  const pageTitle = title || DEFAULT_TITLE;
  const pageDesc = description || DEFAULT_DESCRIPTION;
  const canonicalUrl = `${siteUrl}${path}`;
  const ogImageUrl = image
    ? image.startsWith('http')
      ? image
      : `${siteUrl}${image}`
    : `${siteUrl}/opengraph-image`;

  return {
    title: pageTitle,
    description: pageDesc,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
      types: {
        'text/plain': `${siteUrl}/llms.txt`,
      },
    },
    authors: [{ name: personalInfo.name, url: siteUrl }],
    creator: personalInfo.name,
    publisher: personalInfo.name,
    category: 'Technology',
    keywords: [
      'Ayush Kumar Shinde',
      'Er. Ayush Kumar Shinde',
      'Full Stack Developer',
      'Full Stack Developer Raipur',
      'Full Stack Developer India',
      'MERN Stack Developer',
      'Next.js Developer',
      'TypeScript Developer',
      'React 19',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'Socket.IO',
      'WebRTC',
      'Mediasoup',
      'AI Voice Agents',
      'LiveKit',
      'Google Gemini',
      'Deepgram',
      'Murf Falcon',
      'Hindustaan Innovations',
      'Edito Creative Suite',
      'Taste Pilot',
      'Sahayak Voice Assistant',
    ],
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      title: pageTitle,
      description: pageDesc,
      siteName: `${personalInfo.name} — Portfolio`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${personalInfo.name} — ${personalInfo.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: [ogImageUrl],
      creator: '@ayushcodes',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/favicon.svg' }],
    },
    manifest: '/manifest.webmanifest',
  };
}

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: personalInfo.name,
    alternateName: ['Er. Ayush Kumar Shinde', 'Ayush Shinde'],
    givenName: personalInfo.firstName,
    familyName: personalInfo.lastName,
    jobTitle: personalInfo.title,
    description: DEFAULT_DESCRIPTION,
    url: siteUrl,
    email: `mailto:${personalInfo.email}`,
    telephone: personalInfo.phone,
    image: `${siteUrl}/images/avatar/suit-studio-portrait.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Raipur',
      addressRegion: 'Chhattisgarh',
      addressCountry: 'IN',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Hindustaan Innovations Private Limited',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Raipur',
        addressRegion: 'Chhattisgarh',
        addressCountry: 'IN',
      },
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Shri Shankaracharya Institute of Professional Management and Technology (SSIPMT), Raipur',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU), Bhilai',
      },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'B.Tech in Computer Science & Engineering (First Division, CGPA 7.3/10)',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: '10-day Bharat Voice Agent Program (Voice for Bharat Challenge 2026) — Murf AI',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: "NSS 'B' Certificate (National Service Scheme)",
      },
    ],
    award: [
      '3rd Prize, Arduino Project Competition',
      '1st Prize, Group Song, CSVTU Youth Festival',
    ],
    sameAs: [
      personalInfo.socials.github,
      personalInfo.socials.linkedin,
      personalInfo.socials.twitter,
    ],
    knowsAbout: [
      'Full Stack Development',
      'MERN Stack',
      'Next.js',
      'React.js',
      'React Native',
      'TypeScript',
      'JavaScript',
      'Python',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
      'WebRTC',
      'Mediasoup',
      'MongoDB',
      'PostgreSQL',
      'SQL',
      'Tailwind CSS',
      'shadcn/ui',
      'Radix UI',
      'Redux',
      'AI Voice Agents',
      'Google Gemini',
      'LiveKit',
      'Deepgram',
      'Murf Falcon',
      'Ollama',
      'Web Audio API',
      'WebAssembly',
      'WebGPU',
      'Canvas API',
      'WebGL',
      'SEO',
      'AEO',
      'GEO',
      'AIO',
      'Admin Panel Development',
      'Playwright',
      'Docker',
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: `${personalInfo.name} — Portfolio`,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${siteUrl}/#person`,
    },
  };
}

export function buildProfilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    dateModified: '2026-12-21',
    mainEntity: {
      '@id': `${siteUrl}/#person`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildCreativeWorkJsonLd(project: Project) {
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const imageUrl = project.image.startsWith('http')
    ? project.image
    : `${siteUrl}${project.image}`;

  const sameAs = [project.links.live, project.links.github].filter(
    (u): u is string => Boolean(u)
  );

  return {
    '@context': 'https://schema.org',
    '@type': project.links.github ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${projectUrl}#project`,
    name: project.title,
    headline: project.tagline,
    description: project.description,
    author: {
      '@id': `${siteUrl}/#person`,
    },
    creator: {
      '@id': `${siteUrl}/#person`,
    },
    datePublished: String(project.year),
    keywords: project.tags.join(', '),
    url: projectUrl,
    image: imageUrl,
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
    ...(project.stack?.length ? { programmingLanguage: project.stack } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
