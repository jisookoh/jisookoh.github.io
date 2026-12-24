'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseFieldsetContext,
  BaseFieldsetErrorText,
  BaseFieldsetHelperText,
  BaseFieldsetLegend,
  BaseFieldsetRoot,
  BaseFieldsetRootProvider,
} from './base-fieldset';
import { FieldsetStyleProvider, useFieldsetStyles } from './fieldset.context';
import { fieldsetRecipe } from './fieldset.recipe';
import type {
  FieldsetErrorTextProps,
  FieldsetHelperTextProps,
  FieldsetLegendProps,
  FieldsetRootProps,
  FieldsetRootProviderProps,
} from './fieldset.types';

export const FieldsetRoot = forwardRef<HTMLFieldSetElement, FieldsetRootProps>(
  function FieldsetRoot({ className, size, ...props }, ref) {
    const s = fieldsetRecipe({ size });
    return (
      <FieldsetStyleProvider value={s}>
        <BaseFieldsetRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </FieldsetStyleProvider>
    );
  },
);
FieldsetRoot.displayName = 'Fieldset.Root';

export const FieldsetRootProvider = forwardRef<HTMLFieldSetElement, FieldsetRootProviderProps>(
  function FieldsetRootProvider({ className, size, ...props }, ref) {
    const s = fieldsetRecipe({ size });
    return (
      <FieldsetStyleProvider value={s}>
        <BaseFieldsetRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </FieldsetStyleProvider>
    );
  },
);
FieldsetRootProvider.displayName = 'Fieldset.RootProvider';

export const FieldsetLegend = forwardRef<HTMLLegendElement, FieldsetLegendProps>(
  function FieldsetLegend({ className, ...props }, ref) {
    const s = useFieldsetStyles();
    return (
      <BaseFieldsetLegend {...props} ref={ref} className={mergeClassNames(s.legend, className)} />
    );
  },
);
FieldsetLegend.displayName = 'Fieldset.Legend';

export const FieldsetHelperText = forwardRef<HTMLSpanElement, FieldsetHelperTextProps>(
  function FieldsetHelperText({ className, ...props }, ref) {
    const s = useFieldsetStyles();
    return (
      <BaseFieldsetHelperText
        {...props}
        ref={ref}
        className={mergeClassNames(s.helperText, className)}
      />
    );
  },
);
FieldsetHelperText.displayName = 'Fieldset.HelperText';

export const FieldsetErrorText = forwardRef<HTMLSpanElement, FieldsetErrorTextProps>(
  function FieldsetErrorText({ className, ...props }, ref) {
    const s = useFieldsetStyles();
    return (
      <BaseFieldsetErrorText
        {...props}
        ref={ref}
        className={mergeClassNames(s.errorText, className)}
      />
    );
  },
);
FieldsetErrorText.displayName = 'Fieldset.ErrorText';

export const FieldsetContext = BaseFieldsetContext;
export const Fieldset = {
  Context: FieldsetContext,
  ErrorText: FieldsetErrorText,
  HelperText: FieldsetHelperText,
  Legend: FieldsetLegend,
  Root: FieldsetRoot,
  RootProvider: FieldsetRootProvider,
} as const;
