'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { useRef } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import { useExampleToaster } from './use-example-toaster';
export const Update = () => {
  const toaster = useExampleToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 24,
  });
  const id = useRef<string>(undefined);
  const createToast = () => {
    id.current = toaster.create({
      title: '메시지 전송 중…',
      description: '메시지를 보내는 동안 기다려 주세요.',
      type: 'loading',
    });
  };
  const updateToast = () => {
    if (!id.current || !toaster.isVisible(id.current)) {
      showInteractionResult('Toast', 'Send a message before marking it as sent.');
      return;
    }
    toaster.update(id.current, {
      title: '메시지 전송 완료',
      description: '메시지를 보냈습니다.',
      type: 'success',
    });
  };
  return (
    <div className="hstack">
      <button type="button" className={button.Root} onClick={createToast}>
        메시지 보내기
      </button>
      <button type="button" className={button.Root} onClick={updateToast}>
        전송 완료로 표시
      </button>
      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>{toast.title}</Toast.Title>
              <Toast.Description>
                {toast.description}
              </Toast.Description>
            </Toast.Root>
          )}
        </Toaster>
      </Portal>
    </div>
  );
};
