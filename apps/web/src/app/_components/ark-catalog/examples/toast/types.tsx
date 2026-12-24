'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Portal } from '@ark-ui/react/portal';
import { Toast, Toaster } from '@repo/ui/toast';
import {
  CircleAlertIcon,
  TriangleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  XIcon,
} from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/toast';
import { useExampleToaster } from './use-example-toaster';
const iconMap = {
  success: CircleCheckIcon,
  error: CircleAlertIcon,
  warning: TriangleAlertIcon,
  info: InfoIcon,
};
export const Types = () => {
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
          gap: '[12px]',
          flexWrap: '[wrap]',
        } as SystemStyleObject)}
      >
        <button
          type="button"
          className={button.Root}
          onClick={() =>
            toaster.success({ title: '변경 사항 저장 완료', description: '프로필을 수정했습니다.' })
          }
        >
          성공
        </button>
        <button
          type="button"
          className={button.Root}
          onClick={() =>
            toaster.error({
              title: '업로드 실패',
              description: '파일 업로드 중 오류가 발생했습니다.',
            })
          }
        >
          오류
        </button>
        <button
          type="button"
          className={button.Root}
          onClick={() =>
            toaster.warning({
              title: '저장 공간 부족',
              description: '남은 저장 공간이 10% 미만입니다.',
            })
          }
        >
          경고
        </button>
        <button
          type="button"
          className={button.Root}
          onClick={() =>
            toaster.info({ title: '업데이트 가능', description: '새 버전을 설치할 수 있습니다.' })
          }
        >
          정보
        </button>
      </div>

      <Portal>
        <Toaster toaster={toaster}>
          {(toast) => {
            const ToastIcon = toast.type ? iconMap[toast.type as keyof typeof iconMap] : undefined;
            return (
              <Toast.Root key={toast.id}>
                <Toast.Title>
                  {ToastIcon && <ToastIcon className={styles.Indicator} />}
                  {toast.title}
                </Toast.Title>
                <Toast.Description>
                  {toast.description}
                </Toast.Description>
                <Toast.CloseTrigger aria-label="알림 닫기">
                  <XIcon />
                </Toast.CloseTrigger>
              </Toast.Root>
            );
          }}
        </Toaster>
      </Portal>
    </div>
  );
};
