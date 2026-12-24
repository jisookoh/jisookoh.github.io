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
    id: 'step-1',
    type: 'tooltip',
    title: '첫 번째 기능',
    description: '건너뛰기 버튼으로 안내를 종료할 수 있습니다.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="item-1"]') ?? null,
    actions: [
      { label: '건너뛰기', action: 'dismiss' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-2',
    type: 'tooltip',
    title: '두 번째 기능',
    description: '계속하거나 안내를 건너뛰세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="item-2"]') ?? null,
    actions: [
      { label: '건너뛰기', action: 'dismiss' },
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-3',
    type: 'tooltip',
    title: '마지막 기능',
    description: '마지막 단계입니다.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="item-3"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '완료', action: 'dismiss' },
    ],
  },
];
export const SkipTour = () => {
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

      <div className={styles.ActionButtons}>
        <div data-tour-target="item-1" id={`${demoId}-item-1`} className={styles.Target}>
          항목 1
        </div>
        <div data-tour-target="item-2" id={`${demoId}-item-2`} className={styles.Target}>
          항목 2
        </div>
        <div data-tour-target="item-3" id={`${demoId}-item-3`} className={styles.Target}>
          항목 3
        </div>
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
