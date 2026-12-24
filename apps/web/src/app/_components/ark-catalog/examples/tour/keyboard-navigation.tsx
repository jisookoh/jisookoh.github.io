'use client';
import type { TourStepDetails } from '@repo/ui/tour';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tour, useTour } from '@repo/ui/tour';
import { KeyboardIcon, SparklesIcon, XIcon } from '@repo/ui/icons';
import { useId, useMemo, useRef, type RefObject } from 'react';
import button from '../../styles/button';
import styles from '../../styles/tour';
const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'step-1',
    type: 'tooltip',
    title: '키보드 탐색',
    description: '오른쪽 방향키로 다음 단계로 이동하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="key-1"]') ?? null,
    actions: [{ label: '다음', action: 'next' }],
  },
  {
    id: 'step-2',
    type: 'tooltip',
    title: '이전으로',
    description: '왼쪽 방향키로 돌아가세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="key-2"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-3',
    type: 'tooltip',
    title: '안내 닫기',
    description: 'Esc를 누르면 언제든 안내가 닫힙니다.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="key-3"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '완료', action: 'dismiss' },
    ],
  },
];
export const KeyboardNavigation = () => {
  const demoId = useId();
  const root = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => createSteps(root), [root]);
  const tour = useTour({ steps, keyboardNavigation: true });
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

      <p className={styles.Hint}>
        <KeyboardIcon /> 방향키로 이동하고 Esc로 닫으세요.
      </p>

      <div className={styles.ActionButtons}>
        <div data-tour-target="key-1" id={`${demoId}-key-1`} className={styles.Target}>
          1단계
        </div>
        <div data-tour-target="key-2" id={`${demoId}-key-2`} className={styles.Target}>
          2단계
        </div>
        <div data-tour-target="key-3" id={`${demoId}-key-3`} className={styles.Target}>
          3단계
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
