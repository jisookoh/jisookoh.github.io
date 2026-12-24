'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { useState } from 'react';
import { Marquee } from '@repo/ui/marquee';
import styles from '../../styles/marquee';
const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
  { name: 'Grape', logo: '🍇' },
  { name: 'Watermelon', logo: '🍉' },
  { name: 'Strawberry', logo: '🍓' },
];
export const FiniteLoops = () => {
  const [loopCount, setLoopCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  return (
    <div className="stack">
      <Marquee.Root
        aria-label="과일 목록 스크롤"
        pauseOnInteraction
        loopCount={3}
        onLoopComplete={() => setLoopCount((prev) => prev + 1)}
        onComplete={() => setCompletedCount((prev) => prev + 1)}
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

      <div>
        <p>반복 완료: {loopCount} 회</p>
        <p>애니메이션 완료: {completedCount} 회</p>
      </div>
    </div>
  );
};
