'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import { CalloutStyleProvider, useCalloutStyles } from './callout.context';
import { calloutRecipe } from './callout.recipe';
import type {
  CalloutDescriptionProps,
  CalloutIconProps,
  CalloutRootProps,
  CalloutTitleProps,
} from './callout.types';

export const CalloutRoot = forwardRef<HTMLDivElement, CalloutRootProps>(function CalloutRoot(
  { className, role, size, tone, visual, ...rootProps },
  ref,
) {
  const styles = calloutRecipe({ size, tone, visual });

  return (
    <CalloutStyleProvider value={styles}>
      <div
        {...rootProps}
        ref={ref}
        role={role ?? 'status'}
        className={mergeClassNames(styles.root, className)}
      />
    </CalloutStyleProvider>
  );
});
CalloutRoot.displayName = 'Callout.Root';

export const CalloutIcon = forwardRef<HTMLSpanElement, CalloutIconProps>(function CalloutIcon(
  { className, ...props },
  ref,
) {
  const styles = useCalloutStyles();

  return (
    <span
      {...props}
      aria-hidden={true}
      ref={ref}
      className={mergeClassNames(styles.icon, className)}
      data-part="icon"
    />
  );
});
CalloutIcon.displayName = 'Callout.Icon';

export const CalloutTitle = forwardRef<HTMLDivElement, CalloutTitleProps>(function CalloutTitle(
  { className, ...props },
  ref,
) {
  const styles = useCalloutStyles();

  return (
    <div
      {...props}
      ref={ref}
      className={mergeClassNames(styles.title, className)}
      data-part="title"
    />
  );
});
CalloutTitle.displayName = 'Callout.Title';

export const CalloutDescription = forwardRef<HTMLDivElement, CalloutDescriptionProps>(
  function CalloutDescription({ className, ...props }, ref) {
    const styles = useCalloutStyles();

    return (
      <div
        {...props}
        ref={ref}
        className={mergeClassNames(styles.description, className)}
        data-part="description"
      />
    );
  },
);
CalloutDescription.displayName = 'Callout.Description';

export const Callout = {
  Description: CalloutDescription,
  Icon: CalloutIcon,
  Root: CalloutRoot,
  Title: CalloutTitle,
} as const;
