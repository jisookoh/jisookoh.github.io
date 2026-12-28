import { loadDetail, loadThumbnails } from '@/i18n/messages';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { isLocale, locales } from '@/i18n';
import { getSiteUrl, serializeJsonLd } from '@/lib/site-url';
import { CatalogShell } from '../../../_components/ark-catalog/catalog-shell';
import { ComponentDetailView } from '../../../_components/ark-catalog/component-detail-view';
import { ScrollHint } from '../../../_components/ark-catalog/scroll-hint';
import { buildDetailPanelData } from '../../../_components/ark-catalog/detail-panel-data';
import { dictionary, loadCatalog } from '../../../_components/ark-catalog/dictionary';

interface ComponentPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => dictionary.map((entry) => ({ locale, id: entry.id })));
}

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale)) return {};
  const entry = (await loadCatalog(locale)).find((item) => item.id === id);
  if (!entry) return {};
  const siteUrl = getSiteUrl();
  const title =
    locale === 'en' ? `${entry.title} — Limpy` : `${entry.title} (${entry.english}) — Limpy`;
  const url = `${siteUrl}/${locale}/components/${entry.id}`;

  return {
    title,
    description: entry.description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        locales.map((code) => [code, `${siteUrl}/${code}/components/${entry.id}`]),
      ),
    },
    openGraph: {
      type: 'article',
      title,
      description: entry.description,
      url,
      siteName: 'Limpy',
    },
  };
}

export default async function ComponentDetailPage({ params }: ComponentPageProps) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const entries = await loadCatalog(locale);
  const entry = entries.find((item) => item.id === id);
  if (!entry) notFound();
  setRequestLocale(locale);

  const { client, server } = await loadDetail(locale);
  const panelData = buildDetailPanelData(entry, entries, locale === 'ko' ? undefined : server);
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${locale}/components/${entry.id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: locale === 'en' ? entry.title : `${entry.title} (${entry.english})`,
        description: entry.description,
        url: pageUrl,
        inLanguage: locale,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Limpy', item: `${siteUrl}/${locale}` },
          { '@type': 'ListItem', position: 2, name: entry.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CatalogShell locale={locale} messages={client}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ComponentDetailView
        thumbnails={panelData.comparisons.length ? await loadThumbnails(locale) : undefined}
        labels={server}
        locale={locale}
        entry={entry}
        panelData={panelData}
      />
      <ScrollHint />
    </CatalogShell>
  );
}
