'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseTimerActionTrigger,
  BaseTimerArea,
  BaseTimerContext,
  BaseTimerControl,
  BaseTimerItem,
  BaseTimerRoot,
  BaseTimerRootProvider,
  BaseTimerSeparator,
} from './base-timer';
import { TimerStyleProvider, useTimerStyles } from './timer.context';
import { timerRecipe } from './timer.recipe';
import type {
  TimerActionTriggerProps,
  TimerAreaProps,
  TimerControlProps,
  TimerItemProps,
  TimerRootProps,
  TimerRootProviderProps,
  TimerSeparatorProps,
} from './timer.types';

export const TimerRoot = forwardRef<HTMLDivElement, TimerRootProps>(function TimerRoot(
  { className, size, variant, ...props },
  ref,
) {
  const s = timerRecipe({ size, variant });

  return (
    <TimerStyleProvider value={s}>
      <BaseTimerRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </TimerStyleProvider>
  );
});
TimerRoot.displayName = 'Timer.Root';

export const TimerRootProvider = forwardRef<HTMLDivElement, TimerRootProviderProps>(
  function TimerRootProvider({ className, size, variant, ...props }, ref) {
    const s = timerRecipe({ size, variant });

    return (
      <TimerStyleProvider value={s}>
        <BaseTimerRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </TimerStyleProvider>
    );
  },
);
TimerRootProvider.displayName = 'Timer.RootProvider';

export const TimerArea = forwardRef<HTMLDivElement, TimerAreaProps>(function TimerArea(
  { className, ...props },
  ref,
) {
  const s = useTimerStyles();

  return <BaseTimerArea {...props} ref={ref} className={mergeClassNames(s.area, className)} />;
});
TimerArea.displayName = 'Timer.Area';

export const TimerItem = forwardRef<HTMLDivElement, TimerItemProps>(function TimerItem(
  { className, ...props },
  ref,
) {
  const s = useTimerStyles();

  return <BaseTimerItem {...props} ref={ref} className={mergeClassNames(s.item, className)} />;
});
TimerItem.displayName = 'Timer.Item';

export const TimerSeparator = forwardRef<HTMLDivElement, TimerSeparatorProps>(
  function TimerSeparator({ className, ...props }, ref) {
    const s = useTimerStyles();

    return (
      <BaseTimerSeparator
        {...props}
        ref={ref}
        className={mergeClassNames(s.separator, className)}
      />
    );
  },
);
TimerSeparator.displayName = 'Timer.Separator';

export const TimerControl = forwardRef<HTMLDivElement, TimerControlProps>(function TimerControl(
  { className, ...props },
  ref,
) {
  const s = useTimerStyles();

  return (
    <BaseTimerControl {...props} ref={ref} className={mergeClassNames(s.control, className)} />
  );
});
TimerControl.displayName = 'Timer.Control';

export const TimerActionTrigger = forwardRef<HTMLButtonElement, TimerActionTriggerProps>(
  function TimerActionTrigger({ className, ...props }, ref) {
    const s = useTimerStyles();

    return (
      <BaseTimerActionTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(s.actionTrigger, className)}
      />
    );
  },
);
TimerActionTrigger.displayName = 'Timer.ActionTrigger';

export const TimerContext = BaseTimerContext;

export const Timer = {
  ActionTrigger: TimerActionTrigger,
  Area: TimerArea,
  Context: TimerContext,
  Control: TimerControl,
  Item: TimerItem,
  Root: TimerRoot,
  RootProvider: TimerRootProvider,
  Separator: TimerSeparator,
} as const;
