import { MetadataRoute } from 'next';
import { personalInfo } from '@/data/portfolio';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || personalInfo.siteUrl;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // Explicit AI Search & Answer Engine Crawlers (GEO / AEO / AIO)
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'PerplexityBot',
          'Perplexity-User',
          'Applebot-Extended',
          'Google-Extended',
          'CCBot',
          'Bytespider',
          'Amazonbot',
          'meta-externalagent',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/resume'],
        disallow: ['/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
