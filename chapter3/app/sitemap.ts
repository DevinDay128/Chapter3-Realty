import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';
import { submarkets } from '@/content/submarkets/data';
import { buildings } from '@/content/buildings/data';
import { getAllPosts } from '@/lib/blog';

const toolSlugs = ['dscr', 'rent-estimator', 'str-roi', 'cap-rate', 'cash-on-cash', 'break-even', '1031-timeline'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${base}/invest`, lastModified: now, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${base}/tools`, lastModified: now, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${base}/invest/buildings`, lastModified: now, priority: 0.85, changeFrequency: 'weekly' },
    { url: `${base}/invest/str-regulations`, lastModified: now, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${base}/invest/market-report`, lastModified: now, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${base}/invest/top-condos`, lastModified: now, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${base}/blog`, lastModified: now, priority: 0.8, changeFrequency: 'weekly' },
    { url: `${base}/buyers`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${base}/sellers`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${base}/sellers/valuation`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${base}/about`, lastModified: now, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${base}/about/team`, lastModified: now, priority: 0.5, changeFrequency: 'monthly' },
    { url: `${base}/about/licensing`, lastModified: now, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${base}/contact`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${base}/legal/privacy`, lastModified: now, priority: 0.2, changeFrequency: 'yearly' },
    { url: `${base}/legal/terms`, lastModified: now, priority: 0.2, changeFrequency: 'yearly' },
    { url: `${base}/legal/accessibility`, lastModified: now, priority: 0.2, changeFrequency: 'yearly' },
    { url: `${base}/legal/fair-housing`, lastModified: now, priority: 0.2, changeFrequency: 'yearly' },
    { url: `${base}/legal/afba`, lastModified: now, priority: 0.3, changeFrequency: 'yearly' },
  ];

  const submarketRoutes: MetadataRoute.Sitemap = submarkets.map((s) => ({
    url: `${base}/invest/${s.slug}`,
    lastModified: now,
    priority: 0.85,
    changeFrequency: 'monthly',
  }));

  const buildingRoutes: MetadataRoute.Sitemap = buildings.map((b) => ({
    url: `${base}/invest/buildings/${b.slug}`,
    lastModified: now,
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  const toolRoutes: MetadataRoute.Sitemap = toolSlugs.map((slug) => ({
    url: `${base}/tools/${slug}`,
    lastModified: now,
    priority: 0.75,
    changeFrequency: 'monthly',
  }));

  const posts = await getAllPosts();
  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified || p.date),
    priority: 0.7,
    changeFrequency: 'monthly',
  }));

  return [...staticRoutes, ...submarketRoutes, ...buildingRoutes, ...toolRoutes, ...postRoutes];
}
