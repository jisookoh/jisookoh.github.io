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
    title: '진행 상황',
    description: '아래 진행 막대를 확인하세요.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="progress-1"]') ?? null,
    actions: [{ label: '다음', action: 'next' }],
  },
  {
    id: 'step-2',
    type: 'tooltip',
    title: '절반 완료',
    description: '진행 막대에 현재 위치가 표시됩니다.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="progress-2"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-3',
    type: 'tooltip',
    title: '거의 다 왔어요',
    description: '한 단계만 더 진행하세요.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="progress-3"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-4',
    type: 'tooltip',
    title: '완료!',
    description: '모든 단계를 완료했습니다.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="progress-4"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '완료', action: 'dismiss' },
    ],
  },
];
export const ProgressBar = () => {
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
        <div data-tour-target="progress-1" id={`${demoId}-progress-1`} className={styles.Target}>
          1단계
        </div>
        <div data-tour-target="progress-2" id={`${demoId}-progress-2`} className={styles.Target}>
          2단계
        </div>
        <div data-tour-target="progress-3" id={`${demoId}-progress-3`} className={styles.Target}>
          3단계
        </div>
        <div data-tour-target="progress-4" id={`${demoId}-progress-4`} className={styles.Target}>
          4단계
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
              <div className={styles.ProgressBarBottom}>
                <div
                  className={styles.ProgressFill}
                  style={{ width: `${tour.getProgressPercent()}%` }}
                />
              </div>
            </Tour.Content>
          </Tour.Positioner>
        </Portal>
      </Tour.Root>
    </div>
  );
};
