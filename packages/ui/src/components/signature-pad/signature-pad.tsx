'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseSignaturePadClearTrigger,
  BaseSignaturePadContext,
  BaseSignaturePadControl,
  BaseSignaturePadGuide,
  BaseSignaturePadHiddenInput,
  BaseSignaturePadLabel,
  BaseSignaturePadRoot,
  BaseSignaturePadRootProvider,
  BaseSignaturePadSegment,
} from './base-signature-pad';
import { SignaturePadStyleProvider, useSignaturePadStyles } from './signature-pad.context';
import { signaturePadRecipe } from './signature-pad.recipe';
import type {
  SignaturePadClearTriggerProps,
  SignaturePadControlProps,
  SignaturePadGuideProps,
  SignaturePadHiddenInputProps,
  SignaturePadLabelProps,
  SignaturePadRootProps,
  SignaturePadRootProviderProps,
  SignaturePadSegmentProps,
} from './signature-pad.types';

export const SignaturePadRoot = forwardRef<HTMLDivElement, SignaturePadRootProps>(
  function SignaturePadRoot({ className, readOnly, size, variant, ...props }, ref) {
    const s = signaturePadRecipe({ size, variant });

    return (
      <SignaturePadStyleProvider value={s}>
        <BaseSignaturePadRoot
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
          readOnly={readOnly}
          data-readonly={readOnly ? '' : undefined}
        />
      </SignaturePadStyleProvider>
    );
  },
);
SignaturePadRoot.displayName = 'SignaturePad.Root';

export const SignaturePadRootProvider = forwardRef<HTMLDivElement, SignaturePadRootProviderProps>(
  function SignaturePadRootProvider({ className, size, variant, ...props }, ref) {
    const s = signaturePadRecipe({ size, variant });

    return (
      <SignaturePadStyleProvider value={s}>
        <BaseSignaturePadRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </SignaturePadStyleProvider>
    );
  },
);
SignaturePadRootProvider.displayName = 'SignaturePad.RootProvider';

export const SignaturePadLabel = forwardRef<HTMLLabelElement, SignaturePadLabelProps>(
  function SignaturePadLabel({ className, ...props }, ref) {
    const s = useSignaturePadStyles();
    return (
      <BaseSignaturePadLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
SignaturePadLabel.displayName = 'SignaturePad.Label';

export const SignaturePadControl = forwardRef<HTMLDivElement, SignaturePadControlProps>(
  function SignaturePadControl({ className, ...props }, ref) {
    const s = useSignaturePadStyles();
    return (
      <BaseSignaturePadControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
SignaturePadControl.displayName = 'SignaturePad.Control';

export const SignaturePadSegment = forwardRef<SVGSVGElement, SignaturePadSegmentProps>(
  function SignaturePadSegment({ className, ...props }, ref) {
    const s = useSignaturePadStyles();
    return (
      <BaseSignaturePadSegment
        {...props}
        ref={ref}
        className={mergeClassNames(s.segment, className)}
      />
    );
  },
);
SignaturePadSegment.displayName = 'SignaturePad.Segment';

export const SignaturePadGuide = forwardRef<HTMLDivElement, SignaturePadGuideProps>(
  function SignaturePadGuide({ className, ...props }, ref) {
    const s = useSignaturePadStyles();
    return (
      <BaseSignaturePadGuide {...props} ref={ref} className={mergeClassNames(s.guide, className)} />
    );
  },
);
SignaturePadGuide.displayName = 'SignaturePad.Guide';

export const SignaturePadClearTrigger = forwardRef<
  HTMLButtonElement,
  SignaturePadClearTriggerProps
>(function SignaturePadClearTrigger({ className, ...props }, ref) {
  const s = useSignaturePadStyles();
  return (
    <BaseSignaturePadClearTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(s.clearTrigger, className)}
    />
  );
});
SignaturePadClearTrigger.displayName = 'SignaturePad.ClearTrigger';

export const SignaturePadHiddenInput = forwardRef<HTMLInputElement, SignaturePadHiddenInputProps>(
  function SignaturePadHiddenInput({ className, ...props }, ref) {
    const s = useSignaturePadStyles();
    return (
      <BaseSignaturePadHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
SignaturePadHiddenInput.displayName = 'SignaturePad.HiddenInput';

export const SignaturePadContext = BaseSignaturePadContext;

export const SignaturePad = {
  ClearTrigger: SignaturePadClearTrigger,
  Context: SignaturePadContext,
  Control: SignaturePadControl,
  Guide: SignaturePadGuide,
  HiddenInput: SignaturePadHiddenInput,
  Label: SignaturePadLabel,
  Root: SignaturePadRoot,
  RootProvider: SignaturePadRootProvider,
  Segment: SignaturePadSegment,
} as const;
