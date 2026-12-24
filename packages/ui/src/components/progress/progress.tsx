'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseProgressCircle,
  BaseProgressCircleRange,
  BaseProgressCircleTrack,
  BaseProgressContext,
  BaseProgressLabel,
  BaseProgressRange,
  BaseProgressRoot,
  BaseProgressRootProvider,
  BaseProgressTrack,
  BaseProgressValueText,
  BaseProgressView,
} from './base-progress';
import { ProgressStyleProvider, useProgressStyles } from './progress.context';
import { progressRecipe } from './progress.recipe';
import type {
  ProgressCircleProps,
  ProgressCircleRangeProps,
  ProgressCircleTrackProps,
  ProgressLabelProps,
  ProgressRangeProps,
  ProgressRootProps,
  ProgressRootProviderProps,
  ProgressTrackProps,
  ProgressValueTextProps,
  ProgressViewProps,
} from './progress.types';

export const ProgressRoot = forwardRef<HTMLDivElement, ProgressRootProps>(function ProgressRoot(
  { className, size, variant, ...props },
  ref,
) {
  const s = progressRecipe({ size, variant });

  return (
    <ProgressStyleProvider value={s}>
      <BaseProgressRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </ProgressStyleProvider>
  );
});
ProgressRoot.displayName = 'Progress.Root';

export const ProgressRootProvider = forwardRef<HTMLDivElement, ProgressRootProviderProps>(
  function ProgressRootProvider({ className, size, variant, ...props }, ref) {
    const s = progressRecipe({ size, variant });

    return (
      <ProgressStyleProvider value={s}>
        <BaseProgressRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </ProgressStyleProvider>
    );
  },
);
ProgressRootProvider.displayName = 'Progress.RootProvider';

export const ProgressLabel = forwardRef<HTMLSpanElement, ProgressLabelProps>(function ProgressLabel(
  { className, ...props },
  ref,
) {
  const s = useProgressStyles();

  return <BaseProgressLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />;
});
ProgressLabel.displayName = 'Progress.Label';

export const ProgressValueText = forwardRef<HTMLSpanElement, ProgressValueTextProps>(
  function ProgressValueText({ className, ...props }, ref) {
    const s = useProgressStyles();

    return (
      <BaseProgressValueText
        {...props}
        ref={ref}
        className={mergeClassNames(s.valueText, className)}
      />
    );
  },
);
ProgressValueText.displayName = 'Progress.ValueText';

export const ProgressTrack = forwardRef<HTMLDivElement, ProgressTrackProps>(function ProgressTrack(
  { className, ...props },
  ref,
) {
  const s = useProgressStyles();

  return <BaseProgressTrack {...props} ref={ref} className={mergeClassNames(s.track, className)} />;
});
ProgressTrack.displayName = 'Progress.Track';

export const ProgressRange = forwardRef<HTMLDivElement, ProgressRangeProps>(function ProgressRange(
  { className, ...props },
  ref,
) {
  const s = useProgressStyles();

  return <BaseProgressRange {...props} ref={ref} className={mergeClassNames(s.range, className)} />;
});
ProgressRange.displayName = 'Progress.Range';

export const ProgressCircle = forwardRef<SVGSVGElement, ProgressCircleProps>(
  function ProgressCircle({ className, ...props }, ref) {
    const s = useProgressStyles();

    return (
      <BaseProgressCircle {...props} ref={ref} className={mergeClassNames(s.circle, className)} />
    );
  },
);
ProgressCircle.displayName = 'Progress.Circle';

export const ProgressCircleTrack = forwardRef<SVGCircleElement, ProgressCircleTrackProps>(
  function ProgressCircleTrack({ className, ...props }, ref) {
    const s = useProgressStyles();

    return (
      <BaseProgressCircleTrack
        {...props}
        ref={ref}
        className={mergeClassNames(s.circleTrack, className)}
      />
    );
  },
);
ProgressCircleTrack.displayName = 'Progress.CircleTrack';

export const ProgressCircleRange = forwardRef<SVGCircleElement, ProgressCircleRangeProps>(
  function ProgressCircleRange({ className, ...props }, ref) {
    const s = useProgressStyles();

    return (
      <BaseProgressCircleRange
        {...props}
        ref={ref}
        className={mergeClassNames(s.circleRange, className)}
      />
    );
  },
);
ProgressCircleRange.displayName = 'Progress.CircleRange';

export const ProgressView = forwardRef<HTMLSpanElement, ProgressViewProps>(function ProgressView(
  { className, ...props },
  ref,
) {
  const s = useProgressStyles();

  return <BaseProgressView {...props} ref={ref} className={mergeClassNames(s.view, className)} />;
});
ProgressView.displayName = 'Progress.View';

export const ProgressContext = BaseProgressContext;

export const Progress = {
  Circle: ProgressCircle,
  CircleRange: ProgressCircleRange,
  CircleTrack: ProgressCircleTrack,
  Context: ProgressContext,
  Label: ProgressLabel,
  Range: ProgressRange,
  Root: ProgressRoot,
  RootProvider: ProgressRootProvider,
  Track: ProgressTrack,
  ValueText: ProgressValueText,
  View: ProgressView,
} as const;
