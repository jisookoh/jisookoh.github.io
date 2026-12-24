import type {
  TimerActionTriggerProps as ArkTimerActionTriggerProps,
  TimerAreaProps as ArkTimerAreaProps,
  TimerContextProps as ArkTimerContextProps,
  TimerControlProps as ArkTimerControlProps,
  TimerItemProps as ArkTimerItemProps,
  TimerRootProps as ArkTimerRootProps,
  TimerRootProviderProps as ArkTimerRootProviderProps,
  TimerSeparatorProps as ArkTimerSeparatorProps,
} from '@ark-ui/react/timer';

import type { StyledPrimitiveProps } from '../../internal';
import type { TimerVariants } from './timer.recipe';

export type TimerRootProps = StyledPrimitiveProps<ArkTimerRootProps, TimerVariants>;
export type TimerRootProviderProps = StyledPrimitiveProps<ArkTimerRootProviderProps, TimerVariants>;
export type TimerAreaProps = StyledPrimitiveProps<ArkTimerAreaProps>;
export type TimerItemProps = StyledPrimitiveProps<ArkTimerItemProps>;
export type TimerSeparatorProps = StyledPrimitiveProps<ArkTimerSeparatorProps>;
export type TimerControlProps = StyledPrimitiveProps<ArkTimerControlProps>;
export type TimerActionTriggerProps = StyledPrimitiveProps<ArkTimerActionTriggerProps>;
export type TimerContextProps = ArkTimerContextProps;
