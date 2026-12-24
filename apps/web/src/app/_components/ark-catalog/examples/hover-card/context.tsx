'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { HoverCard } from '@repo/ui/hover-card';
import { Portal } from '@ark-ui/react/portal';
import { ChevronDownIcon, ChevronUpIcon } from '@repo/ui/icons';
import Image from 'next/image';
import styles from '../../styles/hover-card';
export const Context = () => (
  <HoverCard.Root>
    <HoverCard.Context>
      {(context) => (
        <p>
          좋아요{' '}
          <HoverCard.Trigger asChild>
            <a href="#profile">
              @sarah_chen {context.open ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </a>
          </HoverCard.Trigger>{' '}
          외 3명
        </p>
      )}
    </HoverCard.Context>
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
  </HoverCard.Root>
);
