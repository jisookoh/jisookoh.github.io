'use client';

import {
  Steps as ArkSteps,
  useSteps,
  useStepsContext,
  useStepsItemContext,
} from '@ark-ui/react/steps';

export const BaseStepsRoot = ArkSteps.Root;
export const BaseStepsRootProvider = ArkSteps.RootProvider;
export const BaseStepsList = ArkSteps.List;
export const BaseStepsItem = ArkSteps.Item;
export const BaseStepsTrigger = ArkSteps.Trigger;
export const BaseStepsIndicator = ArkSteps.Indicator;
export const BaseStepsSeparator = ArkSteps.Separator;
export const BaseStepsProgress = ArkSteps.Progress;
export const BaseStepsContent = ArkSteps.Content;
export const BaseStepsCompletedContent = ArkSteps.CompletedContent;
export const BaseStepsPrevTrigger = ArkSteps.PrevTrigger;
export const BaseStepsNextTrigger = ArkSteps.NextTrigger;
export const BaseStepsContext = ArkSteps.Context;
export const BaseStepsItemContext = ArkSteps.ItemContext;

export { useSteps, useStepsContext, useStepsItemContext };
