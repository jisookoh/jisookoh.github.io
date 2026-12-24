'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import { useExampleToaster } from './use-example-toaster';
export const Placement = () => {
  const toaster = useExampleToaster({
    placement: 'top-end',
    overlap: true,
    gap: 16,
  });
  return (
    <div>
      <button
        type="button"
        className={button.Root}
        onClick={() =>
          toaster.create({
            title: '알림',
            description: '오른쪽 위에 표시되는 알림입니다.',
            type: 'info',
          })
        }
      >
        오른쪽 위에 알림 표시
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>{toast.title}</Toast.Title>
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
