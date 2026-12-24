'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { HoverCard } from '@repo/ui/hover-card';
import { Portal } from '@ark-ui/react/portal';
import { useState } from 'react';
import Image from 'next/image';
import styles from '../../styles/hover-card';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  const [following, setFollowing] = useState(false);
  return (
    <HoverCard.Root size={size} variant={variant === 'subtle' ? 'subtle' : 'outline'}>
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
              <div className={styles.Header}>
                <Image
                  unoptimized
                  width={64}
                  height={64}
                  className={styles.Avatar}
                  src="https://i.pravatar.cc/300?u=sarah"
                  alt="Sarah Chen"
                />
                <button
                  type="button"
                  className={styles.FollowButton}
                  aria-pressed={following}
                  onClick={() => {
                    setFollowing(!following);
                    showInteractionResult(
                      'Hover card',
                      following ? 'Unfollowed Sarah Chen.' : 'Following Sarah Chen.',
                    );
                  }}
                >
                  {following ? 'Following' : 'Follow'}
                </button>
              </div>
              <div>
                <p className={styles.Name}>Sarah Chen</p>
                <p className={styles.Username}>@sarah_chen</p>
              </div>
              <p className={styles.Bio}>
                Acme에서 인터페이스와 디자인 시스템을 만드는 디자인 엔지니어입니다.
              </p>
            </div>
          </HoverCard.Content>
        </HoverCard.Positioner>
      </Portal>
    </HoverCard.Root>
  );
}
