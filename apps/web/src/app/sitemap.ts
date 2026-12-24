import type { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { getSiteUrl } from '@/lib/site-url';
import { dictionary } from './_components/ark-catalog/dictionary';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const urls: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    urls.push({
      url: `${siteUrl}/${locale}`,
      changeFrequency: 'weekly',
      priority: 1,
    });
    urls.push({
      url: `${siteUrl}/${locale}/variants`,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
    for (const entry of dictionary) {
      urls.push({
        url: `${siteUrl}/${locale}/components/${entry.id}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  return urls;
}
