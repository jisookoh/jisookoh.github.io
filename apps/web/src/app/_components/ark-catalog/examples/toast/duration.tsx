'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { XIcon, ClockIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/toast';
import { useExampleToaster } from './use-example-toaster';
const durations = [
  { label: '1초', value: 1000 },
  { label: '3초', value: 3000 },
  { label: '5초', value: 5000 },
  { label: '∞', value: Infinity },
];
export const Duration = () => {
  const toaster = useExampleToaster({
    overlap: true,
    placement: 'bottom-end',
    gap: 16,
  });
  return (
    <div>
      <div
        className={css({
          display: '[flex]',
          flexWrap: '[wrap]',
          gap: '[8px]',
        } as SystemStyleObject)}
      >
        {durations.map((duration) => (
          <button
            key={duration.label}
            type="button"
            className={button.Root}
            onClick={() =>
              toaster.create({
                title: '알림 설정 완료',
                description: `This notification will ${duration.value === Infinity ? 'stay until dismissed' : `disappear in ${duration.label}`}.`,
                type: 'info',
                duration: duration.value,
              })
            }
          >
            {duration.label}
          </button>
        ))}
      </div>

      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>
                <ClockIcon className={styles.Indicator} />
                {toast.title}
              </Toast.Title>
              <Toast.Description>
                {toast.description}
              </Toast.Description>
              <Toast.CloseTrigger aria-label="알림 닫기">
                <XIcon />
              </Toast.CloseTrigger>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  );
};
