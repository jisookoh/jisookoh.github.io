'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { showcaseStyles as styles } from './design-system-showcase.styles';

const galleries = {
  controls: lazy(() =>
    import('./form-controls-gallery').then((m) => ({ default: m.FormControlsGallery })),
  ),
  inputs: lazy(() =>
    import('./form-inputs-gallery').then((m) => ({ default: m.FormInputsGallery })),
  ),
  navigation: lazy(() =>
    import('./navigation-gallery').then((m) => ({ default: m.NavigationGallery })),
  ),
  overlays: lazy(() => import('./overlays-gallery').then((m) => ({ default: m.OverlaysGallery }))),
  advanced: lazy(() => import('./advanced-gallery').then((m) => ({ default: m.AdvancedGallery }))),
};

export function DeferredGallery({ name }: { name: keyof typeof galleries }) {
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
  const Gallery = galleries[name];
  const fallback = (
    <div ref={marker} className={styles.placeholder} aria-busy="true">
      예제 불러오는 중…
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
