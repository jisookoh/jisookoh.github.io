'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Marquee } from '@repo/ui/marquee';
import styles from '../../styles/marquee';
import type { ExampleOptions } from '../../options';

const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
  { name: 'Grape', logo: '🍇' },
  { name: 'Watermelon', logo: '🍉' },
  { name: 'Strawberry', logo: '🍓' },
];

export function Basic({
  size = 'md',
  variant = 'outline',
  pauseOnHover = false,
  autoFill = false,
  reverse = false,
}: ExampleOptions = {}) {
  return (
    <Marquee.Root
      aria-label="과일 목록 스크롤"
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      pauseOnInteraction={pauseOnHover}
      autoFill={autoFill}
      reverse={reverse}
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
}
