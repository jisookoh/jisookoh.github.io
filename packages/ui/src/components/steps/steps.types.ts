import type {
  StepsCompletedContentProps as ArkStepsCompletedContentProps,
  StepsContentProps as ArkStepsContentProps,
  StepsContextProps as ArkStepsContextProps,
  StepsIndicatorProps as ArkStepsIndicatorProps,
  StepsItemContextProps as ArkStepsItemContextProps,
  StepsItemProps as ArkStepsItemProps,
  StepsListProps as ArkStepsListProps,
  StepsNextTriggerProps as ArkStepsNextTriggerProps,
  StepsPrevTriggerProps as ArkStepsPrevTriggerProps,
  StepsProgressProps as ArkStepsProgressProps,
  StepsRootProps as ArkStepsRootProps,
  StepsRootProviderProps as ArkStepsRootProviderProps,
  StepsSeparatorProps as ArkStepsSeparatorProps,
  StepsTriggerProps as ArkStepsTriggerProps,
} from '@ark-ui/react/steps';

import type { StyledPrimitiveProps } from '../../internal';
import type { StepsVariants } from './steps.recipe';

export type StepsRootProps = StyledPrimitiveProps<ArkStepsRootProps, StepsVariants>;
export type StepsRootProviderProps = StyledPrimitiveProps<ArkStepsRootProviderProps, StepsVariants>;
export type StepsListProps = StyledPrimitiveProps<ArkStepsListProps>;
export type StepsItemProps = StyledPrimitiveProps<ArkStepsItemProps>;
export type StepsTriggerProps = StyledPrimitiveProps<ArkStepsTriggerProps>;
export type StepsIndicatorProps = StyledPrimitiveProps<ArkStepsIndicatorProps>;
export type StepsSeparatorProps = StyledPrimitiveProps<ArkStepsSeparatorProps>;
export type StepsProgressProps = StyledPrimitiveProps<ArkStepsProgressProps>;
export type StepsContentProps = StyledPrimitiveProps<ArkStepsContentProps>;
export type StepsCompletedContentProps = StyledPrimitiveProps<ArkStepsCompletedContentProps>;
export type StepsPrevTriggerProps = StyledPrimitiveProps<ArkStepsPrevTriggerProps>;
export type StepsNextTriggerProps = StyledPrimitiveProps<ArkStepsNextTriggerProps>;
export type StepsContextProps = ArkStepsContextProps;
export type StepsItemContextProps = ArkStepsItemContextProps;
