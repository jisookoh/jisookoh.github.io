'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import type { TourStepDetails } from '@repo/ui/tour';
import { Portal } from '@ark-ui/react/portal';
import { Button } from '@repo/ui/button';
import { Tour, useTour } from '@repo/ui/tour';
import { MoreHorizontalIcon, SaveIcon, SparklesIcon, UploadIcon, XIcon } from '@repo/ui/icons';
import { useId, useMemo, useRef, type RefObject } from 'react';
import styles from '../../styles/tour';
import type { ExampleOptions } from '../../options';

const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'welcome',
    type: 'dialog',
    title: '환영합니다!',
    description: '주요 기능을 함께 살펴보세요.',
    actions: [{ label: '둘러보기 시작', action: 'next' }],
  },
  {
    id: 'upload',
    type: 'tooltip',
    title: '파일 업로드',
    description: '여기를 눌러 클라우드에 파일을 올리세요.',
    target: () =>
      root.current?.querySelector<HTMLElement>('[data-tour-target="btn-upload"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'save',
    type: 'tooltip',
    title: '변경 사항 저장',
    description: '진행 상황을 저장하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="btn-save"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'more',
    type: 'tooltip',
    title: '추가 옵션',
    description: '이 메뉴에서 추가 설정과 작업을 확인하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="btn-more"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'complete',
    type: 'dialog',
    title: '준비 완료!',
    description: '기본 사용법을 익혔습니다.',
    actions: [{ label: '완료', action: 'dismiss' }],
  },
];

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  const demoId = useId();
  const root = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => createSteps(root), [root]);
  const tour = useTour({ steps });
  return (
    <div ref={root} className={styles.Root}>
      <Button size={size} onClick={() => tour.start()}>
        <SparklesIcon /> 둘러보기 시작
      </Button>

      <div className={styles.ActionButtons}>
        <Button data-tour-target="btn-upload" id={`${demoId}-btn-upload`} size={size} visual="outline">
          <UploadIcon /> 업로드
        </Button>
        <Button data-tour-target="btn-save" id={`${demoId}-btn-save`} size={size} visual="outline">
          <SaveIcon /> 저장
        </Button>
        <Button data-tour-target="btn-more" id={`${demoId}-btn-more`} size={size} visual="outline">
          <MoreHorizontalIcon /> 더 보기
        </Button>
      </div>

      <Tour.Root
        tour={tour}
        size={size}
        variant={variant === 'subtle' ? 'subtle' : 'outline'}
      >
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
                      <Tour.ActionTrigger key={action.label} action={action} />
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
}
