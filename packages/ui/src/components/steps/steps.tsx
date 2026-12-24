'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseStepsCompletedContent,
  BaseStepsContent,
  BaseStepsContext,
  BaseStepsIndicator,
  BaseStepsItem,
  BaseStepsItemContext,
  BaseStepsList,
  BaseStepsNextTrigger,
  BaseStepsPrevTrigger,
  BaseStepsProgress,
  BaseStepsRoot,
  BaseStepsRootProvider,
  BaseStepsSeparator,
  BaseStepsTrigger,
} from './base-steps';
import { StepsStyleProvider, useStepsStyles } from './steps.context';
import { stepsRecipe } from './steps.recipe';
import type {
  StepsCompletedContentProps,
  StepsContentProps,
  StepsIndicatorProps,
  StepsItemProps,
  StepsListProps,
  StepsNextTriggerProps,
  StepsPrevTriggerProps,
  StepsProgressProps,
  StepsRootProps,
  StepsRootProviderProps,
  StepsSeparatorProps,
  StepsTriggerProps,
} from './steps.types';

export const StepsRoot = forwardRef<HTMLDivElement, StepsRootProps>(function StepsRoot(
  { className, size, variant, ...rootProps },
  ref,
) {
  const styles = stepsRecipe({ size, variant });

  return (
    <StepsStyleProvider value={styles}>
      <BaseStepsRoot {...rootProps} ref={ref} className={mergeClassNames(styles.root, className)} />
    </StepsStyleProvider>
  );
});
StepsRoot.displayName = 'Steps.Root';

export const StepsRootProvider = forwardRef<HTMLDivElement, StepsRootProviderProps>(
  function StepsRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = stepsRecipe({ size, variant });

    return (
      <StepsStyleProvider value={styles}>
        <BaseStepsRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </StepsStyleProvider>
    );
  },
);
StepsRootProvider.displayName = 'Steps.RootProvider';

export const StepsList = forwardRef<HTMLDivElement, StepsListProps>(function StepsList(
  { className, ...listProps },
  ref,
) {
  const styles = useStepsStyles();
  return (
    <BaseStepsList {...listProps} ref={ref} className={mergeClassNames(styles.list, className)} />
  );
});
StepsList.displayName = 'Steps.List';

export const StepsItem = forwardRef<HTMLDivElement, StepsItemProps>(function StepsItem(
  { className, ...itemProps },
  ref,
) {
  const styles = useStepsStyles();
  return (
    <BaseStepsItem {...itemProps} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
StepsItem.displayName = 'Steps.Item';

export const StepsTrigger = forwardRef<HTMLButtonElement, StepsTriggerProps>(function StepsTrigger(
  { className, ...triggerProps },
  ref,
) {
  const styles = useStepsStyles();
  return (
    <BaseStepsTrigger
      {...triggerProps}
      ref={ref}
      className={mergeClassNames(styles.trigger, className)}
    />
  );
});
StepsTrigger.displayName = 'Steps.Trigger';

export const StepsIndicator = forwardRef<HTMLDivElement, StepsIndicatorProps>(
  function StepsIndicator({ className, ...indicatorProps }, ref) {
    const styles = useStepsStyles();
    return (
      <BaseStepsIndicator
        {...indicatorProps}
        ref={ref}
        className={mergeClassNames(styles.indicator, className)}
      />
    );
  },
);
StepsIndicator.displayName = 'Steps.Indicator';

export const StepsSeparator = forwardRef<HTMLDivElement, StepsSeparatorProps>(
  function StepsSeparator({ className, ...separatorProps }, ref) {
    const styles = useStepsStyles();
    return (
      <BaseStepsSeparator
        {...separatorProps}
        ref={ref}
        className={mergeClassNames(styles.separator, className)}
      />
    );
  },
);
StepsSeparator.displayName = 'Steps.Separator';

export const StepsProgress = forwardRef<HTMLDivElement, StepsProgressProps>(function StepsProgress(
  { className, ...progressProps },
  ref,
) {
  const styles = useStepsStyles();
  return (
    <BaseStepsProgress
      {...progressProps}
      ref={ref}
      className={mergeClassNames(styles.progress, className)}
    />
  );
});
StepsProgress.displayName = 'Steps.Progress';

export const StepsContent = forwardRef<HTMLDivElement, StepsContentProps>(function StepsContent(
  { className, ...contentProps },
  ref,
) {
  const styles = useStepsStyles();
  return (
    <BaseStepsContent
      {...contentProps}
      ref={ref}
      className={mergeClassNames(styles.content, className)}
    />
  );
});
StepsContent.displayName = 'Steps.Content';

export const StepsCompletedContent = forwardRef<HTMLDivElement, StepsCompletedContentProps>(
  function StepsCompletedContent({ className, ...completedContentProps }, ref) {
    const styles = useStepsStyles();
    return (
      <BaseStepsCompletedContent
        {...completedContentProps}
        ref={ref}
        className={mergeClassNames(styles.completedContent, className)}
      />
    );
  },
);
StepsCompletedContent.displayName = 'Steps.CompletedContent';

export const StepsPrevTrigger = forwardRef<HTMLButtonElement, StepsPrevTriggerProps>(
  function StepsPrevTrigger({ className, ...prevTriggerProps }, ref) {
    const styles = useStepsStyles();
    return (
      <BaseStepsPrevTrigger
        {...prevTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.prevTrigger, className)}
      />
    );
  },
);
StepsPrevTrigger.displayName = 'Steps.PrevTrigger';

export const StepsNextTrigger = forwardRef<HTMLButtonElement, StepsNextTriggerProps>(
  function StepsNextTrigger({ className, ...nextTriggerProps }, ref) {
    const styles = useStepsStyles();
    return (
      <BaseStepsNextTrigger
        {...nextTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.nextTrigger, className)}
      />
    );
  },
);
StepsNextTrigger.displayName = 'Steps.NextTrigger';

export const StepsContext = BaseStepsContext;
export const StepsItemContext = BaseStepsItemContext;

export const Steps = {
  CompletedContent: StepsCompletedContent,
  Content: StepsContent,
  Context: StepsContext,
  Indicator: StepsIndicator,
  Item: StepsItem,
  ItemContext: StepsItemContext,
  List: StepsList,
  NextTrigger: StepsNextTrigger,
  PrevTrigger: StepsPrevTrigger,
  Progress: StepsProgress,
  Root: StepsRoot,
  RootProvider: StepsRootProvider,
  Separator: StepsSeparator,
  Trigger: StepsTrigger,
} as const;
