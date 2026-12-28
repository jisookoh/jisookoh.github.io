import { loadCatalog } from '../_components/ark-catalog/dictionary';
import { loadHome, loadThumbnails } from '@/i18n/messages';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { isLocale, locales } from '@/i18n';
import { getSiteUrl, serializeJsonLd } from '@/lib/site-url';
import { CatalogBrowser } from '../_components/ark-catalog/catalog-browser';
import { CatalogShell } from '../_components/ark-catalog/catalog-shell';
import { ToasterArt } from '../_components/ark-catalog/toaster-art';
import { buildCatalogListData } from '../_components/ark-catalog/catalog-list-data';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const siteUrl = getSiteUrl();
  const {
    server: { title, description },
  } = await loadHome(locale);
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: Object.fromEntries(locales.map((code) => [code, `${siteUrl}/${code}`])),
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: 'Limpy',
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const { server, client } = await loadHome(locale);
  const { items, groups } = buildCatalogListData(await loadCatalog(locale), server.groups, locale);
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: server.title,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    numberOfItems: items.length,
  };

  return (
    <CatalogShell locale={locale} messages={client}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CatalogBrowser
        thumbnails={await loadThumbnails(locale)}
        locale={locale}
        items={items}
        groups={groups}
        art={<ToasterArt />}
      />
    </CatalogShell>
  );
}
