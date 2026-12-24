'use client';
import type { TourStepDetails } from '@repo/ui/tour';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tour, useTour, waitForEvent } from '@repo/ui/tour';
import { PlusIcon, SparklesIcon, XIcon } from '@repo/ui/icons';
import { useState, useId, useMemo, useRef, type RefObject } from 'react';
import button from '../../styles/button';
import styles from '../../styles/tour';
const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'intro',
    type: 'dialog',
    title: '동적 요소',
    description: '새 요소가 나타날 때까지 기다리는 예제입니다.',
    actions: [{ label: '시작', action: 'next' }],
  },
  {
    id: 'add-item',
    type: 'tooltip',
    title: '항목 추가하기',
    description: '버튼을 눌러 목록에 항목을 추가하세요.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="btn-add-item"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent(target, 'click');
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'new-item',
    type: 'tooltip',
    title: '새 항목 추가 완료',
    description: '요소가 나타날 때까지 기다린 뒤 이 단계를 표시했습니다.',
    target: () => root.current?.querySelector<HTMLElement>('[data-item="new"]') ?? null,
    effect({ show, update }) {
      const container = root.current;
      if (!container) return;
      if (container.querySelector('[data-item="new"]')) {
        show();
        return;
      }
      const observer = new MutationObserver(() => {
        if (!container.querySelector('[data-item="new"]')) return;
        cleanup();
        show();
      });
      const timer = setTimeout(() => {
        cleanup();
        update({
          type: 'dialog',
          title: '새 항목을 기다리는 중',
          description: '안내를 닫고 항목을 추가한 후 다시 시작하세요.',
        });
        show();
      }, 5000);
      const cleanup = () => {
        observer.disconnect();
        clearTimeout(timer);
      };
      observer.observe(container, { childList: true, subtree: true });
      return cleanup;
    },
    actions: [{ label: '다음', action: 'next' }],
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '안내 완료',
    description: '동적으로 추가되는 항목을 기다리는 방법을 익혔습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];
export const WaitForElement = () => {
  const demoId = useId();
  const root = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => createSteps(root), [root]);
  const tour = useTour({ steps });
  const [items, setItems] = useState<string[]>(['Item 1', 'Item 2']);
  const addItem = () => {
    setItems((prev) => (prev.length < 12 ? [...prev, `Item ${prev.length + 1}`] : prev));
  };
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

      <button
        data-tour-target="btn-add-item"
        id={`${demoId}-btn-add-item`}
        type="button"
        className={button.Root}
        onClick={addItem}
      >
        <PlusIcon /> 항목 추가
      </button>

      <div className={styles.List}>
        {items.map((item, index) => (
          <div
            key={item}
            className={styles.ListItem}
            data-item={index === items.length - 1 && items.length > 2 ? 'new' : undefined}
          >
            {item}
          </div>
        ))}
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
