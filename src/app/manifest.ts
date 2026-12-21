import { MetadataRoute } from 'next';
import { personalInfo } from '@/data/portfolio';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalInfo.name} — Full Stack Developer`,
    short_name: 'Ayush Shinde',
    description: personalInfo.shortBio,
    start_url: '/',
    display: 'standalone',
    background_color: '#08090D',
    theme_color: '#6366F1',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
