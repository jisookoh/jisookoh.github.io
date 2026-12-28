import { NextIntlClientProvider } from 'next-intl';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { loadVariants } from '@/i18n/messages';
import { setRequestLocale } from 'next-intl/server';

import { isLocale } from '@/i18n';
import { DesignSystemShowcase } from '../../_components/design-system-showcase';
import { pageStyles as styles } from '../../page.styles';

export default async function VariantsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const { client, back, eyebrow, title, description, sections, catalogNavigation } =
    await loadVariants(locale);
  return (
    <main className={styles.main}>
      <section className={styles.section} aria-labelledby="variants-title">
        <header className={styles.hero}>
          <Link prefetch={false} href={`/${locale}`}>
            {back}
          </Link>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.heading} id="variants-title">
            {title}
          </h1>
          <p className={styles.description}>{description}</p>
        </header>
        <NextIntlClientProvider messages={{ variants: client }}>
          <DesignSystemShowcase labels={{ ...sections, navLabel: catalogNavigation }} />
        </NextIntlClientProvider>
      </section>
    </main>
  );
}
