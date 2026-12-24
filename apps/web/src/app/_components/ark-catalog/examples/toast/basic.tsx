'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Button } from '@repo/ui/button';
import { Toast, Toaster } from '@repo/ui/toast';
import {
  CircleAlert,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
} from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';
import { useExampleToaster } from './use-example-toaster';

function getStatusIcon(type: string | undefined) {
  if (type === 'success') return CircleCheckIcon;
  if (type === 'warning') return TriangleAlertIcon;
  if (type === 'error') return CircleAlert;
  return InfoIcon;
}

export function Basic({
  size = 'md',
  variant = 'solid',
  tone = 'info',
  label = '저장되었습니다',
}: ExampleOptions = {}) {
  const toastVariant = variant === 'subtle' ? 'subtle' : 'solid';
  const toastType =
    tone === 'success' || tone === 'warning' || tone === 'error' ? tone : 'info';
  const toaster = useExampleToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 24,
  });
  return (
    <div>
      <Button
        size={size}
        onClick={() =>
          toaster.create({
            title: label,
            description: '변경 사항이 안전하게 반영되었습니다.',
            type: toastType,
          })
        }
      >
        알림 띄우기
      </Button>
      <Portal>
        <Toaster toaster={toaster} size={size} variant={toastVariant}>
          {(toast) => {
            const Icon = getStatusIcon(toast.type);
            return (
              <Toast.Root key={toast.id}>
                <Toast.StatusIcon>
                  <Icon aria-hidden />
                </Toast.StatusIcon>
                <Toast.Title>{toast.title}</Toast.Title>
                <Toast.Description>{toast.description}</Toast.Description>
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
}
