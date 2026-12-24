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
    id: 'welcome',
    type: 'dialog',
    title: '환영합니다!',
    description: '대화상자, 툴팁, 플로팅 단계를 살펴봅니다.',
    actions: [{ label: '둘러보기 시작', action: 'next' }],
  },
  {
    id: 'tooltip-step',
    type: 'tooltip',
    title: '툴팁 단계',
    description: '특정 요소 옆에 툴팁으로 표시됩니다.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="target-element"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'floating-step',
    type: 'floating',
    placement: 'bottom-end',
    title: '플로팅 단계',
    description: '요소와 관계없이 화면의 고정 위치에 표시됩니다.',
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '안내 완료!',
    description: '모든 단계 유형을 살펴봤습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];
export const MixedTypes = () => {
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

      <div
        data-tour-target="target-element"
        id={`${demoId}-target-element`}
        className={styles.Target}
      >
        대상 요소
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
