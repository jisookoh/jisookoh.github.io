import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { showcaseStyles as styles } from './design-system-showcase.styles';

export const sizes = ['sm', 'md', 'lg'] as const;

export function VariantLabel({ value }: { value: string }) {
  const t = useTranslations('variants.labels');
  return t.has(value) ? t(value) : value;
}

export function ShowcaseSection({
  children,
  description,
  id,
  kicker,
  title,
}: {
  children: ReactNode;
  description: string;
  id: string;
  kicker: string;
  title: string;
}) {
  const titleId = `${id}-title`;
  return (
    <section aria-labelledby={titleId} className={styles.section} id={id}>
      <header className={styles.sectionHeader}>
        <p className={styles.sectionKicker}>{kicker}</p>
        <h2 className={styles.sectionTitle} id={titleId}>
          {title}
        </h2>
        <p className={styles.sectionDescription}>{description}</p>
      </header>
      <div className={styles.componentGrid}>{children}</div>
    </section>
  );
}

export function ShowcaseCard({
  children,
  id,
  interactive = false,
}: {
  children: ReactNode;
  id: string;
  interactive?: boolean;
}) {
  const t = useTranslations('variants');
  const titleId = `${id}-title`;
  return (
    <article aria-labelledby={titleId} className={styles.card} id={id}>
      <header className={styles.cardHeader}>
        <h3 className={styles.cardTitle} id={titleId}>
          {t(`cards.${id}.title`)}
        </h3>
        <p className={styles.cardDescription}>{t(`cards.${id}.description`)}</p>
      </header>
      {interactive ? <p className={styles.interactionHint}>{t('hint')}</p> : null}
      <div className={styles.demoSurface}>{children}</div>
    </article>
  );
}

export function VariantRow({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className={styles.matrix}>
      <p className={styles.matrixLabel}>
        <VariantLabel value={label} />
      </p>
      <div className={styles.matrixRow}>{children}</div>
    </div>
  );
}
