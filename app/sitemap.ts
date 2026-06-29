import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { getAllSlugs } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectRoutes = getAllSlugs().map((slug) => ({
    url: `${site.url}/projects/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectRoutes,
  ];
}
