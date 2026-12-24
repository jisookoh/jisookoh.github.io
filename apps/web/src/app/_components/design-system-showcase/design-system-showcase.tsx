import { DeferredGallery } from './deferred-gallery';
import { showcaseStyles as styles } from './design-system-showcase.styles';
import { FoundationsGallery } from './foundations-gallery';
import { ShowcaseSection } from './showcase-card';

const sections = ['foundations', 'forms', 'navigation', 'overlays', 'advanced'] as const;
type Section = (typeof sections)[number];
export type DesignSystemShowcaseLabels = Record<
  Section,
  { description: string; kicker: string; title: string }
> & { navLabel: string };

export function DesignSystemShowcase({ labels }: { labels: DesignSystemShowcaseLabels }) {
  return (
    <div className={styles.gallery}>
      <nav aria-label={labels.navLabel} className={styles.nav}>
        {sections.map((id) => (
          <a className={styles.navLink} href={`#${id}`} key={id}>
            {labels[id].title}
          </a>
        ))}
      </nav>
      {sections.map((id) => (
        <ShowcaseSection key={id} id={id} {...labels[id]}>
          {id === 'foundations' ? (
            <FoundationsGallery />
          ) : id === 'forms' ? (
            <>
              <DeferredGallery name="controls" />
              <DeferredGallery name="inputs" />
            </>
          ) : (
            <DeferredGallery name={id} />
          )}
        </ShowcaseSection>
      ))}
    </div>
  );
}
