'use client';

import { Progress as ArkProgress, useProgress, useProgressContext } from '@ark-ui/react/progress';

export const BaseProgressRoot = ArkProgress.Root;
export const BaseProgressRootProvider = ArkProgress.RootProvider;
export const BaseProgressLabel = ArkProgress.Label;
export const BaseProgressValueText = ArkProgress.ValueText;
export const BaseProgressTrack = ArkProgress.Track;
export const BaseProgressRange = ArkProgress.Range;
export const BaseProgressCircle = ArkProgress.Circle;
export const BaseProgressCircleTrack = ArkProgress.CircleTrack;
export const BaseProgressCircleRange = ArkProgress.CircleRange;
export const BaseProgressView = ArkProgress.View;
export const BaseProgressContext = ArkProgress.Context;

export { useProgress, useProgressContext };
