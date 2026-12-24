'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import { XIcon, LoaderIcon, CircleCheckIcon, CircleAlertIcon } from '@repo/ui/icons';
import { useEffect, useRef } from 'react';
import button from '../../styles/button';
import styles from '../../styles/toast';
import { useExampleToaster } from './use-example-toaster';
export const PromiseToast = () => {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);
  const toaster = useExampleToaster({
    overlap: true,
    placement: 'bottom-end',
    gap: 16,
  });
  const handleUpload = (succeeds: boolean) => {
    if (timers.current.size >= 4) return;
    const uploadFile = () =>
      new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => {
          timers.current.delete(timer);
          if (succeeds) resolve();
          else reject(new Error('Simulated upload failed'));
        }, 1500);
        timers.current.add(timer);
      });
    toaster.promise(uploadFile, {
      loading: {
        title: '파일 업로드 중…',
        description: '문서를 업로드하는 동안 기다려 주세요.',
      },
      success: {
        title: '업로드 완료',
        description: '파일을 업로드했습니다.',
      },
      error: {
        title: '업로드 실패',
        description: '파일을 업로드하지 못했습니다. 다시 시도하세요.',
      },
    });
  };
  const getIcon = (type: string | undefined) => {
    switch (type) {
      case 'loading':
        return <LoaderIcon className={styles.Indicator} data-type="loading" />;
      case 'success':
        return <CircleCheckIcon className={styles.Indicator} />;
      case 'error':
        return <CircleAlertIcon className={styles.Indicator} />;
      default:
        return null;
    }
  };
  return (
    <div>
      <button type="button" className={button.Root} onClick={() => handleUpload(true)}>
        업로드 성공
      </button>
      <button type="button" className={button.Root} onClick={() => handleUpload(false)}>
        업로드 오류 재현
      </button>

      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => (
            <Toast.Root key={toast.id}>
              <Toast.Title>
                {getIcon(toast.type)}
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
