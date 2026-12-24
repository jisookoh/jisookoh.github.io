'use client';
import { forwardRef } from 'react';
import { createStyledPart, mergeClassNames } from '../../internal';
import * as B from './base-date-input';
import { DateInputStyleProvider, useDateInputStyles } from './date-input.context';
import { dateInputRecipe } from './date-input.recipe';
import type * as T from './date-input.types';
export const DateInputRoot = forwardRef<HTMLDivElement, T.DateInputRootProps>(
  function DateInputRoot({ className, size, variant, ...props }, ref) {
    const styles = dateInputRecipe({ size, variant });
    return (
      <DateInputStyleProvider value={styles}>
        <B.BaseDateInputRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </DateInputStyleProvider>
    );
  },
);
DateInputRoot.displayName = 'DateInput.Root';
export const DateInputRootProvider = forwardRef<HTMLDivElement, T.DateInputRootProviderProps>(
  function DateInputRootProvider({ className, size, variant, ...props }, ref) {
    const styles = dateInputRecipe({ size, variant });
    return (
      <DateInputStyleProvider value={styles}>
        <B.BaseDateInputRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </DateInputStyleProvider>
    );
  },
);
DateInputRootProvider.displayName = 'DateInput.RootProvider';
export const DateInputLabel = createStyledPart<HTMLLabelElement, T.DateInputLabelProps, 'label'>(
  B.BaseDateInputLabel,
  useDateInputStyles,
  'label',
  'DateInput.Label',
);
export const DateInputControl = createStyledPart<
  HTMLDivElement,
  T.DateInputControlProps,
  'control'
>(B.BaseDateInputControl, useDateInputStyles, 'control', 'DateInput.Control');
export const DateInputSegmentGroup = createStyledPart<
  HTMLDivElement,
  T.DateInputSegmentGroupProps,
  'segmentGroup'
>(B.BaseDateInputSegmentGroup, useDateInputStyles, 'segmentGroup', 'DateInput.SegmentGroup');
export const DateInputSegment = createStyledPart<
  HTMLSpanElement,
  T.DateInputSegmentProps,
  'segment'
>(B.BaseDateInputSegment, useDateInputStyles, 'segment', 'DateInput.Segment');
export const DateInputHiddenInput = createStyledPart<
  HTMLInputElement,
  T.DateInputHiddenInputProps,
  'hiddenInput'
>(B.BaseDateInputHiddenInput, useDateInputStyles, 'hiddenInput', 'DateInput.HiddenInput');
export const DateInputContext = B.BaseDateInputContext;
export const DateInputSegmentContext = B.BaseDateInputSegmentContext;
export const DateInput = {
  Context: DateInputContext,
  Control: DateInputControl,
  HiddenInput: DateInputHiddenInput,
  Label: DateInputLabel,
  Root: DateInputRoot,
  RootProvider: DateInputRootProvider,
  Segment: DateInputSegment,
  SegmentContext: DateInputSegmentContext,
  SegmentGroup: DateInputSegmentGroup,
} as const;
