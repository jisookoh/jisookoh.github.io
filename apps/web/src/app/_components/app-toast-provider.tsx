'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';

import { CircleAlert, CircleCheck, CircleX, Info, LoaderCircle, X } from '@repo/ui/icons';
import { Toast, type ToastType } from '@repo/ui/toast';

import { getServerToastGroups, getToastGroups, subscribeToastGroups } from './app-toast-store';
export { appToast } from './app-toast-store';
export type {
  AppToastCreateOptions,
  AppToastPosition,
  AppToastStatusOptions,
} from './app-toast-store';

function renderStatusIcon(type: ToastType | undefined) {
  if (type === 'success') return <CircleCheck aria-hidden="true" />;
  if (type === 'error') return <CircleX aria-hidden="true" />;
  if (type === 'warning') return <CircleAlert aria-hidden="true" />;
  if (type === 'loading') return <LoaderCircle aria-hidden="true" />;
  return <Info aria-hidden="true" />;
}

export function AppToastProvider() {
  const t = useTranslations('common');
  return <ToastViewport region={t('toastRegion')} close={t('closeToast')} />;
}

export function ToastViewport({ region, close }: { region: string; close: string }) {
  const toasterEntries = useSyncExternalStore(
    subscribeToastGroups,
    getToastGroups,
    getServerToastGroups,
  );

  return (
    <Toast.Portal>
      {toasterEntries.map((entry) => (
        <Toast.Toaster aria-label={region} key={entry.id} toaster={entry.toaster}>
          {(item) => (
            <Toast.Root>
              <Toast.StatusIcon>{renderStatusIcon(item.type)}</Toast.StatusIcon>
              {item.title != null ? <Toast.Title>{item.title}</Toast.Title> : null}
              {item.description != null ? (
                <Toast.Description>{item.description}</Toast.Description>
              ) : null}
              {item.action ? <Toast.ActionTrigger>{item.action.label}</Toast.ActionTrigger> : null}
              {item.closable ? (
                <Toast.CloseTrigger aria-label={close}>
                  <X aria-hidden="true" />
                </Toast.CloseTrigger>
              ) : null}
            </Toast.Root>
          )}
        </Toast.Toaster>
      ))}
    </Toast.Portal>
  );
}
