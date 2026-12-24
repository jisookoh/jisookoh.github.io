'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { XIcon, InfoIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/toast';
import { useExampleToaster } from './use-example-toaster';
export const MaxToasts = () => {
  const toaster = useExampleToaster({
    max: 3,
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
        <button
          type="button"
          className={button.Root}
          onClick={() =>
            toaster.create({
              title: '새 알림',
              description: '새 메시지가 도착했습니다.',
              type: 'info',
            })
          }
        >
          알림 추가
        </button>
        <button
          type="button"
          className={button.Root}
          onClick={() => {
            const messages = [
              'John liked your post',
              'Sarah commented on your photo',
              'New follower: @designpro',
              'Your post was shared 10 times',
              'Meeting reminder in 15 minutes',
            ];
            messages.forEach((msg) => {
              toaster.create({
                title: '알림',
                description: msg,
                type: 'info',
              });
            });
          }}
        >
          알림 5개 추가
        </button>
      </div>

      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <InfoIcon className={styles.Indicator} />
              <div
                className={css({
                  flex: '[1]',
                } as SystemStyleObject)}
              >
                <Toast.Title>{toast.title}</Toast.Title>
                <Toast.Description>
                  {toast.description}
                </Toast.Description>
              </div>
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
