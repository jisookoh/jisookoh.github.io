'use client';
import type { TourStepDetails } from '@repo/ui/tour';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tour, useTour, waitForEvent } from '@repo/ui/tour';
import { SparklesIcon, XIcon } from '@repo/ui/icons';
import { useId, useMemo, useRef, type RefObject } from 'react';
import button from '../../styles/button';
import styles from '../../styles/tour';
const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'intro',
    type: 'dialog',
    title: '따라 하기',
    description: '각 단계의 작업을 완료하면 다음 안내가 나타납니다.',
    actions: [{ label: '시작', action: 'next' }],
  },
  {
    id: 'click-add',
    type: 'tooltip',
    title: '추가 버튼 누르기',
    description: '항목 추가 버튼을 눌러 계속하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="btn-add"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent(target, 'click');
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'click-edit',
    type: 'tooltip',
    title: '편집 버튼 누르기',
    description: '편집 버튼을 누르세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="btn-edit"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent(target, 'click');
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'click-delete',
    type: 'tooltip',
    title: '삭제 버튼 누르기',
    description: '마지막으로 삭제 버튼을 누르세요.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="btn-delete"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent(target, 'click');
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '잘했어요!',
    description: '모든 실습을 완료했습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];
export const WaitForClick = () => {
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
        <SparklesIcon /> 실습 시작
      </button>

      <div className={styles.ActionButtons}>
        <button
          data-tour-target="btn-add"
          id={`${demoId}-btn-add`}
          type="button"
          className={button.Root}
        >
          항목 추가
        </button>
        <button
          data-tour-target="btn-edit"
          id={`${demoId}-btn-edit`}
          type="button"
          className={button.Root}
        >
          편집
        </button>
        <button
          data-tour-target="btn-delete"
          id={`${demoId}-btn-delete`}
          type="button"
          className={button.Root}
        >
          삭제
        </button>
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
