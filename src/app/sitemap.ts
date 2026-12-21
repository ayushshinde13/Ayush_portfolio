import { MetadataRoute } from 'next';
import { projects, personalInfo } from '@/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || personalInfo.siteUrl;
  const lastModified = new Date('2026-12-21');

  const projectUrls: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
    images: p.image ? [`${siteUrl}${p.image}`] : undefined,
  }));

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/resume`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...projectUrls,
  ];
}
