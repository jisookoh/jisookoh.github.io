'use client';

import { memo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import { modalStore, type ModalAction, type ModalEntry } from '@repo/hooks';
import { Button } from '@repo/ui/button';
import { Dialog } from '@repo/ui/dialog';
import { X } from '@repo/ui/icons';

import { appModalProviderStyles as styles } from './app-modal-provider.styles';

function getActionVisual(intent: ModalAction['intent']) {
  return intent === 'secondary' ? 'outline' : 'solid';
}

function getActionClassName(intent: ModalAction['intent']) {
  return intent === 'danger' ? styles.dangerAction : undefined;
}

function getActionKey(entry: ModalEntry, action: ModalAction, index: number) {
  return action.id ?? `${entry.id}-action-${index}`;
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { then?: unknown }).then === 'function';
}

async function handleModalAction({
  action,
  actionKey,
  entry,
  setLoadingActionKey,
}: {
  action: ModalAction;
  actionKey: string;
  entry: ModalEntry;
  setLoadingActionKey: (actionKey: string | null) => void;
}) {
  if (action.disabled || action.isLoading) {
    return;
  }

  let didSetLoading = false;

  try {
    const actionResult = action.onClick?.({
      clear: () => modalStore.clear(),
      close: () => modalStore.close(entry.id),
      id: entry.id,
      update: (updates) => modalStore.update(entry.id, updates),
    });

    if (isPromiseLike(actionResult)) {
      didSetLoading = true;
      setLoadingActionKey(actionKey);
      await actionResult;
    }

    if (action.closeOnClick !== false) modalStore.close(entry.id);
  } catch (error) {
    console.error(error);
  } finally {
    if (didSetLoading) {
      setLoadingActionKey(null);
    }
  }
}

export const AppModal = memo(function AppModal({
  entry,
  isTopModal,
}: {
  entry: ModalEntry;
  isTopModal: boolean;
}) {
  const t = useTranslations('common');
  const [loadingActionKey, setLoadingActionKey] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const actions: readonly ModalAction[] = entry.actions.length
    ? entry.actions
    : [{ intent: 'primary', label: t('confirm') }];

  return (
    <Dialog.Root
      closeOnEscape={entry.closeOnEscape}
      closeOnInteractOutside={entry.closeOnInteractOutside}
      open={entry.open}
      onExitComplete={() => modalStore.remove(entry.id)}
      onOpenChange={(details) => {
        if (!details.open && isTopModal) {
          modalStore.close(entry.id);
        }
      }}
      size={entry.size ?? 'md'}
    >
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content className={styles.content} ref={contentRef}>
            <Dialog.Title>{entry.title}</Dialog.Title>
            {entry.description != null ? (
              <Dialog.Description>{entry.description}</Dialog.Description>
            ) : null}
            <Dialog.CloseTrigger aria-label={t('closeModal')}>
              <X aria-hidden={true} className={styles.closeIcon} strokeWidth={2.25} />
            </Dialog.CloseTrigger>

            {entry.content != null ? <div className={styles.body}>{entry.content}</div> : null}

            <div className={styles.actions}>
              {actions.map((action, index) => {
                const actionKey = getActionKey(entry, action, index);

                return (
                  <Button
                    key={actionKey}
                    className={getActionClassName(action.intent)}
                    disabled={action.disabled}
                    isLoading={action.isLoading || loadingActionKey === actionKey}
                    size="md"
                    type="button"
                    visual={getActionVisual(action.intent)}
                    onClick={() => {
                      void handleModalAction({
                        action,
                        actionKey,
                        entry,
                        setLoadingActionKey: (nextActionKey) => {
                          // React clears the DOM ref on unmount; no mount-tracking Effect needed.
                          if (contentRef.current !== null) {
                            setLoadingActionKey(nextActionKey);
                          }
                        },
                      });
                    }}
                  >
                    {action.defaultLabel ? t(action.defaultLabel) : action.label}
                  </Button>
                );
              })}
            </div>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Portal>
    </Dialog.Root>
  );
});
