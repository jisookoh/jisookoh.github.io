'use client';
import type { TourStepDetails } from '@repo/ui/tour';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tour, useTour } from '@repo/ui/tour';
import { SparklesIcon, XIcon } from '@repo/ui/icons';
import { useId, useMemo, useRef, type RefObject } from 'react';
import button from '../../styles/button';
import styles from '../../styles/tour';
const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'intro',
    type: 'dialog',
    title: '비동기 데이터 불러오기',
    description: '데이터를 받은 뒤 단계를 표시합니다.',
    actions: [{ label: '다음', action: 'next' }],
  },
  {
    id: 'user-info',
    type: 'tooltip',
    title: '불러오는 중…',
    description: '사용자 정보를 가져오는 중…',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="user-card"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
    effect({ show, update }) {
      // A local request simulation keeps the example deterministic and works offline.
      const timer = setTimeout(() => {
        update({
          title: '환영합니다, Alex Morgan 님!',
          description: '공개 프로젝트가 12개, 팔로워가 240명입니다.',
        });
        show();
      }, 1000);
      return () => clearTimeout(timer);
    },
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '안내 완료',
    description: '프로필 정보를 불러온 뒤 단계를 표시했습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];
export const AsyncStep = () => {
  const demoId = useId();
  const root = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => createSteps(root), [root]);
  const tour = useTour({ steps });
  return (
    <div ref={root} className={styles.Root}>
      <button
        type="button"
        data-variant="surface"
        className={button.Root}
        onClick={() => tour.start()}
      >
        <SparklesIcon /> 둘러보기 시작
      </button>

      <div data-tour-target="user-card" id={`${demoId}-user-card`} className={styles.Target}>
        프로필 카드
      </div>

      <Tour.Root tour={tour}>
        <Portal>
          <Tour.Backdrop />
          <Tour.Spotlight />
          <Tour.Positioner>
            <Tour.Content>
              <Tour.Arrow>
                <Tour.ArrowTip />
              </Tour.Arrow>
              <Tour.CloseTrigger aria-label="닫기">
                <XIcon />
              </Tour.CloseTrigger>
              <Tour.ProgressText />
              <Tour.Title />
              <Tour.Description />
              <Tour.Control>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger
                        key={action.label}
                        action={action}
                      />
                    ))
                  }
                </Tour.Actions>
              </Tour.Control>
            </Tour.Content>
          </Tour.Positioner>
        </Portal>
      </Tour.Root>
    </div>
  );
};
