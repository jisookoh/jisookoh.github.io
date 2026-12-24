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
  const title = 'Limpy — 찾고, 만지고, 바로 쓰는 UI 도감';
  const description =
    '60개 Ark UI·Panda CSS 컴포넌트의 라이브 미리보기, 속성 조작, 코드 스니펫, AI 프롬프트를 한곳에서 탐색합니다.';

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

  const { items, groups } = buildCatalogListData();
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Limpy UI 컴포넌트 도감',
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    numberOfItems: items.length,
  };

  return (
    <CatalogShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CatalogBrowser locale={locale} items={items} groups={groups} art={<ToasterArt />} />
    </CatalogShell>
  );
}
