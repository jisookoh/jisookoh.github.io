'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseClipboardContext,
  BaseClipboardControl,
  BaseClipboardIndicator,
  BaseClipboardInput,
  BaseClipboardLabel,
  BaseClipboardRoot,
  BaseClipboardRootProvider,
  BaseClipboardTrigger,
  BaseClipboardValueText,
} from './base-clipboard';
import { ClipboardStyleProvider, useClipboardStyles } from './clipboard.context';
import { clipboardRecipe } from './clipboard.recipe';
import type {
  ClipboardControlProps,
  ClipboardIndicatorProps,
  ClipboardInputProps,
  ClipboardLabelProps,
  ClipboardRootProps,
  ClipboardRootProviderProps,
  ClipboardTriggerProps,
  ClipboardValueTextProps,
} from './clipboard.types';

export const ClipboardRoot = forwardRef<HTMLDivElement, ClipboardRootProps>(function ClipboardRoot(
  { className, size, variant, ...props },
  ref,
) {
  const s = clipboardRecipe({ size, variant });

  return (
    <ClipboardStyleProvider value={s}>
      <BaseClipboardRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </ClipboardStyleProvider>
  );
});
ClipboardRoot.displayName = 'Clipboard.Root';

export const ClipboardRootProvider = forwardRef<HTMLDivElement, ClipboardRootProviderProps>(
  function ClipboardRootProvider({ className, size, variant, ...props }, ref) {
    const s = clipboardRecipe({ size, variant });

    return (
      <ClipboardStyleProvider value={s}>
        <BaseClipboardRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </ClipboardStyleProvider>
    );
  },
);
ClipboardRootProvider.displayName = 'Clipboard.RootProvider';

export const ClipboardLabel = forwardRef<HTMLLabelElement, ClipboardLabelProps>(
  function ClipboardLabel({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
ClipboardLabel.displayName = 'Clipboard.Label';

export const ClipboardControl = forwardRef<HTMLDivElement, ClipboardControlProps>(
  function ClipboardControl({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
ClipboardControl.displayName = 'Clipboard.Control';

export const ClipboardInput = forwardRef<HTMLInputElement, ClipboardInputProps>(
  function ClipboardInput({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardInput {...props} ref={ref} className={mergeClassNames(s.input, className)} />
    );
  },
);
ClipboardInput.displayName = 'Clipboard.Input';

export const ClipboardTrigger = forwardRef<HTMLButtonElement, ClipboardTriggerProps>(
  function ClipboardTrigger({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(s.trigger, className)}
      />
    );
  },
);
ClipboardTrigger.displayName = 'Clipboard.Trigger';

export const ClipboardIndicator = forwardRef<HTMLDivElement, ClipboardIndicatorProps>(
  function ClipboardIndicator({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
ClipboardIndicator.displayName = 'Clipboard.Indicator';

export const ClipboardValueText = forwardRef<HTMLDivElement, ClipboardValueTextProps>(
  function ClipboardValueText({ className, ...props }, ref) {
    const s = useClipboardStyles();

    return (
      <BaseClipboardValueText
        {...props}
        ref={ref}
        className={mergeClassNames(s.valueText, className)}
      />
    );
  },
);
ClipboardValueText.displayName = 'Clipboard.ValueText';

export const ClipboardContext = BaseClipboardContext;

export const Clipboard = {
  Context: ClipboardContext,
  Control: ClipboardControl,
  Indicator: ClipboardIndicator,
  Input: ClipboardInput,
  Label: ClipboardLabel,
  Root: ClipboardRoot,
  RootProvider: ClipboardRootProvider,
  Trigger: ClipboardTrigger,
  ValueText: ClipboardValueText,
} as const;
