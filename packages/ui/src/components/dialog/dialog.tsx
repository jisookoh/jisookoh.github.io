'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseDialogBackdrop,
  BaseDialogCloseTrigger,
  BaseDialogContent,
  BaseDialogContext,
  BaseDialogDescription,
  BaseDialogPortal,
  BaseDialogPositioner,
  BaseDialogRoot,
  BaseDialogRootProvider,
  BaseDialogTitle,
  BaseDialogTrigger,
} from './base-dialog';
import { DialogStyleProvider, useDialogStyles } from './dialog.context';
import { dialogRecipe } from './dialog.recipe';
import type {
  DialogBackdropProps,
  DialogCloseTriggerProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogPositionerProps,
  DialogRootProps,
  DialogRootProviderProps,
  DialogTitleProps,
  DialogTriggerProps,
} from './dialog.types';

export function DialogRoot({ size, ...rootProps }: DialogRootProps) {
  const styles = dialogRecipe({ size });

  return (
    <DialogStyleProvider value={styles}>
      <BaseDialogRoot {...rootProps} />
    </DialogStyleProvider>
  );
}
DialogRoot.displayName = 'Dialog.Root';

export function DialogRootProvider({ size, ...rootProviderProps }: DialogRootProviderProps) {
  const styles = dialogRecipe({ size });

  return (
    <DialogStyleProvider value={styles}>
      <BaseDialogRootProvider {...rootProviderProps} />
    </DialogStyleProvider>
  );
}
DialogRootProvider.displayName = 'Dialog.RootProvider';

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ className, ...triggerProps }, ref) {
    const styles = useDialogStyles();

    return (
      <BaseDialogTrigger
        {...triggerProps}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
DialogTrigger.displayName = 'Dialog.Trigger';

export const DialogBackdrop = forwardRef<HTMLDivElement, DialogBackdropProps>(
  function DialogBackdrop({ className, ...backdropProps }, ref) {
    const styles = useDialogStyles();

    return (
      <BaseDialogBackdrop
        {...backdropProps}
        ref={ref}
        className={mergeClassNames(styles.backdrop, className)}
      />
    );
  },
);
DialogBackdrop.displayName = 'Dialog.Backdrop';

export const DialogPositioner = forwardRef<HTMLDivElement, DialogPositionerProps>(
  function DialogPositioner({ className, ...positionerProps }, ref) {
    const styles = useDialogStyles();

    return (
      <BaseDialogPositioner
        {...positionerProps}
        ref={ref}
        className={mergeClassNames(styles.positioner, className)}
      />
    );
  },
);
DialogPositioner.displayName = 'Dialog.Positioner';

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { className, ...contentProps },
  ref,
) {
  const styles = useDialogStyles();

  return (
    <BaseDialogContent
      {...contentProps}
      ref={ref}
      className={mergeClassNames(styles.content, className)}
    />
  );
});
DialogContent.displayName = 'Dialog.Content';

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle(
  { className, ...titleProps },
  ref,
) {
  const styles = useDialogStyles();

  return (
    <BaseDialogTitle
      {...titleProps}
      ref={ref}
      className={mergeClassNames(styles.title, className)}
    />
  );
});
DialogTitle.displayName = 'Dialog.Title';

export const DialogDescription = forwardRef<HTMLDivElement, DialogDescriptionProps>(
  function DialogDescription({ className, ...descriptionProps }, ref) {
    const styles = useDialogStyles();

    return (
      <BaseDialogDescription
        {...descriptionProps}
        ref={ref}
        className={mergeClassNames(styles.description, className)}
      />
    );
  },
);
DialogDescription.displayName = 'Dialog.Description';

export const DialogCloseTrigger = forwardRef<HTMLButtonElement, DialogCloseTriggerProps>(
  function DialogCloseTrigger({ className, ...closeTriggerProps }, ref) {
    const styles = useDialogStyles();

    return (
      <BaseDialogCloseTrigger
        {...closeTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.closeTrigger, className)}
      />
    );
  },
);
DialogCloseTrigger.displayName = 'Dialog.CloseTrigger';

export const DialogContext = BaseDialogContext;
export const DialogPortal = BaseDialogPortal;

export const Dialog = {
  Backdrop: DialogBackdrop,
  CloseTrigger: DialogCloseTrigger,
  Content: DialogContent,
  Context: DialogContext,
  Description: DialogDescription,
  Portal: DialogPortal,
  Positioner: DialogPositioner,
  Root: DialogRoot,
  RootProvider: DialogRootProvider,
  Title: DialogTitle,
  Trigger: DialogTrigger,
} as const;
