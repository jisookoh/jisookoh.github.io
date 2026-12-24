'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Marquee } from '@repo/ui/marquee';
import styles from '../../styles/marquee';
const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
];
export const AutoFill = () => (
  <Marquee.Root
    aria-label="과일 목록 스크롤"
    pauseOnInteraction
    autoFill
    spacing="2rem"
  >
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
  </Marquee.Root>
);
