import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { isLocale } from '@/i18n';
import { DesignSystemShowcase } from '../../_components/design-system-showcase';
import { pageStyles as styles } from '../../page.styles';

export default async function VariantsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const section = (name: 'advanced' | 'foundations' | 'forms' | 'navigation' | 'overlays') => ({
    description: t(`sections.${name}.description`),
    kicker: t(`sections.${name}.kicker`),
    title: t(`sections.${name}.title`),
  });

  return (
    <main className={styles.main}>
      <section className={styles.section} aria-labelledby="variants-title">
        <header className={styles.hero}>
          <Link prefetch={false} href={`/${locale}`}>
            ← Ark UI 기능 예제로 돌아가기
          </Link>
          <p className={styles.eyebrow}>프로젝트 디자인 시스템</p>
          <h1 className={styles.heading} id="variants-title">
            크기·색상·형태 변형
          </h1>
          <p className={styles.description}>
            같은 컴포넌트의 크기와 색상, 형태를 비교하고 직접 조작해 보세요.
          </p>
        </header>
        <DesignSystemShowcase
          labels={{
            advanced: section('advanced'),
            foundations: section('foundations'),
            forms: section('forms'),
            navigation: section('navigation'),
            overlays: section('overlays'),
            navLabel: t('catalogNavigation'),
          }}
        />
      </section>
    </main>
  );
}
