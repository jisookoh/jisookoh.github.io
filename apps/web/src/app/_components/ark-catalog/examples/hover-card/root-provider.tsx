'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { HoverCard, useHoverCard } from '@repo/ui/hover-card';
import { Portal } from '@ark-ui/react/portal';
import Image from 'next/image';
import styles from '../../styles/hover-card';
export const RootProvider = () => {
  const hoverCard = useHoverCard();
  return (
    <div className="stack">
      <output>열림: {String(hoverCard.open)}</output>
      <HoverCard.RootProvider value={hoverCard}>
        <p>
          좋아요{' '}
          <HoverCard.Trigger asChild>
            <a href="#profile">@sarah_chen</a>
          </HoverCard.Trigger>{' '}
          외 3명
        </p>
        <Portal>
          <HoverCard.Positioner>
            <HoverCard.Content>
              <HoverCard.Arrow>
                <HoverCard.ArrowTip />
              </HoverCard.Arrow>
              <div className={styles.Body}>
                <Image
                  unoptimized
                  width={64}
                  height={64}
                  className={styles.Avatar}
                  src="https://i.pravatar.cc/300?u=sarah"
                  alt="Sarah Chen"
                />
                <div>
                  <p className={styles.Name}>Sarah Chen</p>
                  <p className={styles.Username}>@sarah_chen</p>
                </div>
                <p className={styles.Bio}>Acme 디자인 엔지니어</p>
              </div>
            </HoverCard.Content>
          </HoverCard.Positioner>
        </Portal>
      </HoverCard.RootProvider>
    </div>
  );
};
