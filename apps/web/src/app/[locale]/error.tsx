'use client';

import { useTranslations } from 'next-intl';

import { Button } from '@repo/ui/button';
import { pageStyles as styles } from '../page.styles';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('errorPage');
  return (
    <main className={styles.main}>
      <section className={styles.section} role="alert">
        <h1 className={styles.heading}>{t('title')}</h1>
        <p className={styles.description}>{t('description')}</p>
        <Button type="button" onClick={reset}>
          {t('retry')}
        </Button>
      </section>
    </main>
  );
}
