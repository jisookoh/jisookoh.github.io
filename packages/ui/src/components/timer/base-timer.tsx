'use client';

import { Timer as ArkTimer, useTimer, useTimerContext } from '@ark-ui/react/timer';

export const BaseTimerRoot = ArkTimer.Root;
export const BaseTimerRootProvider = ArkTimer.RootProvider;
export const BaseTimerArea = ArkTimer.Area;
export const BaseTimerItem = ArkTimer.Item;
export const BaseTimerSeparator = ArkTimer.Separator;
export const BaseTimerControl = ArkTimer.Control;
export const BaseTimerActionTrigger = ArkTimer.ActionTrigger;
export const BaseTimerContext = ArkTimer.Context;

export { useTimer, useTimerContext };
