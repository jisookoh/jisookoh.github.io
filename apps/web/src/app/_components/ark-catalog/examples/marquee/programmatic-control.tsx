'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Marquee, useMarquee } from '@repo/ui/marquee';
import button from '../../styles/button';
import styles from '../../styles/marquee';
const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
  { name: 'Grape', logo: '🍇' },
  { name: 'Watermelon', logo: '🍉' },
  { name: 'Strawberry', logo: '🍓' },
];
export const ProgrammaticControl = () => {
  const marquee = useMarquee();
  return (
    <div className="stack">
      <Marquee.RootProvider aria-label="과일 목록 스크롤" value={marquee}>
        <Marquee.Viewport>
          <Marquee.Content>
            {items.map((item, i) => (
              <Marquee.Item key={i}>
                <span className={styles.ItemLogo}>{item.logo}</span>
                <span className={styles.ItemName}>{item.name}</span>
              </Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
      </Marquee.RootProvider>

      <div className="hstack">
        <button type="button" className={button.Root} onClick={() => marquee.pause()}>
          일시 정지
        </button>
        <button type="button" className={button.Root} onClick={() => marquee.resume()}>
          계속
        </button>
      </div>
    </div>
  );
};
