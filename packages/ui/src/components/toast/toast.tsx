'use client';
import { Fragment, forwardRef } from 'react';
import { createStyledPart, mergeClassNames } from '../../internal';
import * as B from './base-toast';
import { ToastStyleProvider, useToastStyles } from './toast.context';
import { toastRecipe } from './toast.recipe';
import type * as T from './toast.types';

export const Toaster = forwardRef<HTMLDivElement, T.ToasterProps>(function Toaster(
  { children, className, size, variant, ...props },
  ref,
) {
  const styles = toastRecipe({ size, variant });
  return (
    <ToastStyleProvider value={styles}>
      <B.BaseToaster {...props} ref={ref} className={mergeClassNames(styles.toaster, className)}>
        {(item) => <Fragment key={item.id}>{children(item)}</Fragment>}
      </B.BaseToaster>
    </ToastStyleProvider>
  );
});
Toaster.displayName = 'Toast.Toaster';

export const ToastRoot = createStyledPart<HTMLDivElement, T.ToastRootProps, 'root'>(
  B.BaseToastRoot,
  useToastStyles,
  'root',
  'Toast.Root',
);

export const ToastStatusIcon = forwardRef<HTMLSpanElement, T.ToastStatusIconProps>(
  function ToastStatusIcon({ className, ...props }, ref) {
    const styles = useToastStyles();
    return (
      <span
        {...props}
        ref={ref}
        className={mergeClassNames(styles.statusIcon, className)}
        data-part="status-icon"
        data-scope="toast"
      />
    );
  },
);
ToastStatusIcon.displayName = 'Toast.StatusIcon';

export const ToastTitle = createStyledPart<HTMLDivElement, T.ToastTitleProps, 'title'>(
  B.BaseToastTitle,
  useToastStyles,
  'title',
  'Toast.Title',
);

export const ToastDescription = createStyledPart<
  HTMLDivElement,
  T.ToastDescriptionProps,
  'description'
>(B.BaseToastDescription, useToastStyles, 'description', 'Toast.Description');

export const ToastActionTrigger = createStyledPart<
  HTMLButtonElement,
  T.ToastActionTriggerProps,
  'actionTrigger'
>(B.BaseToastActionTrigger, useToastStyles, 'actionTrigger', 'Toast.ActionTrigger');

export const ToastCloseTrigger = createStyledPart<
  HTMLButtonElement,
  T.ToastCloseTriggerProps,
  'closeTrigger'
>(B.BaseToastCloseTrigger, useToastStyles, 'closeTrigger', 'Toast.CloseTrigger');

export const ToastContext = B.BaseToastContext;
export function ToastPortal(props: T.ToastPortalProps) {
  return <B.BaseToastPortal {...props} />;
}
ToastPortal.displayName = 'Toast.Portal';

export const Toast = {
  ActionTrigger: ToastActionTrigger,
  CloseTrigger: ToastCloseTrigger,
  Context: ToastContext,
  Description: ToastDescription,
  Portal: ToastPortal,
  Root: ToastRoot,
  StatusIcon: ToastStatusIcon,
  Title: ToastTitle,
  Toaster,
} as const;
