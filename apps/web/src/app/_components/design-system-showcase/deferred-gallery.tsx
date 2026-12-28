'use client';

import { useLocale, useTranslations } from 'next-intl';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { showcaseStyles as styles } from './design-system-showcase.styles';

const galleries = {
  controls: 'form-controls',
  inputs: 'form-inputs',
  navigation: 'navigation',
  overlays: 'overlays',
  advanced: 'advanced',
};
function gallery(name: string, locale: string) {
  return lazy<() => React.ReactElement>(
    () => import(`../../../../.catalog/galleries/${locale}/${name}-gallery.tsx`),
  );
}
const cache = new Map<string, ReturnType<typeof gallery>>();
export function DeferredGallery({ name }: { name: keyof typeof galleries }) {
  const t = useTranslations('variants');
  const [visible, setVisible] = useState(false);
  const marker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!marker.current || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '480px 0px' },
    );
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);
  const locale = useLocale();
  const key = locale + '/' + name;
  const Gallery = cache.get(key) ?? gallery(galleries[name], locale);
  cache.set(key, Gallery);
  const fallback = (
    <div ref={marker} className={styles.placeholder} aria-busy="true">
      {t('loading')}
    </div>
  );
  return visible ? (
    <Suspense fallback={fallback}>
      <Gallery />
    </Suspense>
  ) : (
    fallback
  );
}
