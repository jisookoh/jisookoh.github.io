'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import { useExampleToaster } from './use-example-toaster';
export const Action = () => {
  const toaster = useExampleToaster({
    placement: 'bottom-end',
    gap: 24,
  });
  return (
    <div>
      <button
        type="button"
        className={button.Root}
        onClick={() =>
          toaster.create({
            title: '일정을 만들었습니다.',
            description: '일정 안내를 이메일로 보냈습니다.',
            type: 'info',
            action: {
              label: '실행 취소',
              onClick: () => {
                showInteractionResult('Toast', 'Event creation undone.');
              },
            },
          })
        }
      >
        일정 만들기
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>{toast.title}</Toast.Title>
              <Toast.Description>
                {toast.description}
              </Toast.Description>
              {toast.action && (
                <Toast.ActionTrigger>
                  {toast.action?.label}
                </Toast.ActionTrigger>
              )}
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  );
};
