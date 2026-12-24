'use client';
import type { TourStepDetails } from '@repo/ui/tour';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tour, useTour } from '@repo/ui/tour';
import { SparklesIcon, XIcon } from '@repo/ui/icons';
import { useState, useId, useMemo, useRef, type RefObject } from 'react';
import button from '../../styles/button';
import styles from '../../styles/tour';
const createSteps = (root: RefObject<HTMLDivElement | null>): TourStepDetails[] => [
  {
    id: 'step-1',
    type: 'tooltip',
    title: '첫 단계',
    description: '이동하면서 아래 기록을 확인하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="event-1"]') ?? null,
    actions: [{ label: '다음', action: 'next' }],
  },
  {
    id: 'step-2',
    type: 'tooltip',
    title: '두 번째 단계',
    description: '단계가 바뀌면 이벤트가 발생합니다.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="event-2"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '다음', action: 'next' },
    ],
  },
  {
    id: 'step-3',
    type: 'tooltip',
    title: '마지막 단계',
    description: '안내를 완료하고 상태 변화를 확인하세요.',
    target: () => root.current?.querySelector<HTMLElement>('[data-tour-target="event-3"]') ?? null,
    actions: [
      { label: '이전', action: 'prev' },
      { label: '완료', action: 'dismiss' },
    ],
  },
];
export const Events = () => {
  const demoId = useId();
  const root = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => createSteps(root), [root]);
  const [logs, setLogs] = useState<string[]>([]);
  const addLog = (message: string) => {
    setLogs((prev) => [...prev.slice(-29), message]);
  };
  const tour = useTour({
    steps,
    onStepChange(details) {
      addLog(`Step changed: ${details.stepId}`);
    },
    onStatusChange(details) {
      addLog(`Status: ${details.status}`);
    },
  });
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
        <div data-tour-target="event-1" id={`${demoId}-event-1`} className={styles.Target}>
          1단계
        </div>
        <div data-tour-target="event-2" id={`${demoId}-event-2`} className={styles.Target}>
          2단계
        </div>
        <div data-tour-target="event-3" id={`${demoId}-event-3`} className={styles.Target}>
          3단계
        </div>
      </div>

      <div className={styles.EventLog}>
        <strong>이벤트 기록:</strong>
        {logs.length === 0 ? (
          <div className={styles.EventLogItem}>안내를 시작하면 이벤트가 표시됩니다.</div>
        ) : (
          logs.map((log, i) => (
            <div key={i} className={styles.EventLogItem}>
              {log}
            </div>
          ))
        )}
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
