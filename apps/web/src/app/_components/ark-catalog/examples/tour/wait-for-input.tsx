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
    title: '양식 작성 안내',
    description: '순서에 따라 양식을 작성하세요.',
    actions: [{ label: '시작', action: 'next' }],
  },
  {
    id: 'enter-name',
    type: 'tooltip',
    title: '이름 입력',
    description: '입력란에 이름을 입력하세요.',
    target: () =>
      root.current?.querySelector<HTMLInputElement>('[data-tour-target="input-name"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent<HTMLInputElement>(target, 'input', {
        predicate: (el) => el.value.trim().length >= 2,
      });
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'enter-email',
    type: 'tooltip',
    title: '이메일 입력',
    description: '유효한 이메일 주소를 입력하세요.',
    target: () =>
      root.current?.querySelector<HTMLInputElement>('[data-tour-target="input-email"]') ?? null,
    effect({ next, target, show }) {
      show();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const [promise, cancel] = waitForEvent<HTMLInputElement>(target, 'input', {
        predicate: (el) => emailRegex.test(el.value),
      });
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'check-terms',
    type: 'tooltip',
    title: '약관 동의',
    description: '체크박스를 선택해 약관에 동의하세요.',
    target: () =>
      root.current?.querySelector<HTMLInputElement>('[data-tour-target="checkbox-terms"]') ?? null,
    effect({ next, target, show }) {
      show();
      const [promise, cancel] = waitForEvent<HTMLInputElement>(target, 'change', {
        predicate: (el) => el.checked,
      });
      promise.then(() => next());
      return cancel;
    },
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '작성 완료!',
    description: '양식을 모두 작성했습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];
export const WaitForInput = () => {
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
        <SparklesIcon /> 양식 안내 시작
      </button>

      <div className={styles.Form}>
        <div className={styles.FormField}>
          <label htmlFor={`${demoId}-input-name`}>이름</label>
          <input
            aria-label="이름 입력"
            data-tour-target="input-name"
            id={`${demoId}-input-name`}
            type="text"
            placeholder="이름 입력"
            className={styles.Input}
          />
        </div>
        <div className={styles.FormField}>
          <label htmlFor={`${demoId}-input-email`}>이메일</label>
          <input
            aria-label="이메일 입력"
            data-tour-target="input-email"
            id={`${demoId}-input-email`}
            type="email"
            placeholder="이메일 입력"
            className={styles.Input}
          />
        </div>
        <div className={styles.FormFieldInline}>
          <input
            data-tour-target="checkbox-terms"
            id={`${demoId}-checkbox-terms`}
            type="checkbox"
            className={styles.Checkbox}
          />
          <label htmlFor={`${demoId}-checkbox-terms`}>이용약관에 동의합니다.</label>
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
