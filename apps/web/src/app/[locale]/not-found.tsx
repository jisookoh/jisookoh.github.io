import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { pageStyles as styles } from '../page.styles';

export default async function NotFoundPage() {
  const t = await getTranslations('notFound');
  return (
    <main className={styles.main}>
      <section className={styles.section}>
        <h1 className={styles.heading}>{t('title')}</h1>
        <p className={styles.description}>{t('description')}</p>
        <Link href="/">{t('backHome')}</Link>
      </section>
    </main>
  );
}
