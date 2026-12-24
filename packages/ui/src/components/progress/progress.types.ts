import type {
  ProgressCircleProps as ArkProgressCircleProps,
  ProgressCircleRangeProps as ArkProgressCircleRangeProps,
  ProgressCircleTrackProps as ArkProgressCircleTrackProps,
  ProgressContextProps as ArkProgressContextProps,
  ProgressLabelProps as ArkProgressLabelProps,
  ProgressRangeProps as ArkProgressRangeProps,
  ProgressRootProps as ArkProgressRootProps,
  ProgressRootProviderProps as ArkProgressRootProviderProps,
  ProgressTrackProps as ArkProgressTrackProps,
  ProgressValueTextProps as ArkProgressValueTextProps,
  ProgressViewProps as ArkProgressViewProps,
} from '@ark-ui/react/progress';

import type { StyledPrimitiveProps } from '../../internal';
import type { ProgressVariants } from './progress.recipe';

export type ProgressRootProps = StyledPrimitiveProps<ArkProgressRootProps, ProgressVariants>;
export type ProgressRootProviderProps = StyledPrimitiveProps<
  ArkProgressRootProviderProps,
  ProgressVariants
>;
export type ProgressLabelProps = StyledPrimitiveProps<ArkProgressLabelProps>;
export type ProgressValueTextProps = StyledPrimitiveProps<ArkProgressValueTextProps>;
export type ProgressTrackProps = StyledPrimitiveProps<ArkProgressTrackProps>;
export type ProgressRangeProps = StyledPrimitiveProps<ArkProgressRangeProps>;
export type ProgressCircleProps = StyledPrimitiveProps<ArkProgressCircleProps>;
export type ProgressCircleTrackProps = StyledPrimitiveProps<ArkProgressCircleTrackProps>;
export type ProgressCircleRangeProps = StyledPrimitiveProps<ArkProgressCircleRangeProps>;
export type ProgressViewProps = StyledPrimitiveProps<ArkProgressViewProps>;
export type ProgressContextProps = ArkProgressContextProps;
