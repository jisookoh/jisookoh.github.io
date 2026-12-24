'use client';
export {
  SegmentGroup,
  SegmentGroupContext,
  SegmentGroupIndicator,
  SegmentGroupItem,
  SegmentGroupItemContext,
  SegmentGroupItemControl,
  SegmentGroupItemHiddenInput,
  SegmentGroupItemText,
  SegmentGroupLabel,
  SegmentGroupRoot,
  SegmentGroupRootProvider,
} from './segment-group';
export {
  useSegmentGroup,
  useSegmentGroupContext,
  useSegmentGroupItemContext,
} from './base-segment-group';
export { segmentGroupRecipe } from './segment-group.recipe';
export type { SegmentGroupVariants } from './segment-group.recipe';
export type {
  SegmentGroupContextProps,
  SegmentGroupIndicatorProps,
  SegmentGroupItemContextProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemProps,
  SegmentGroupItemTextProps,
  SegmentGroupLabelProps,
  SegmentGroupRootProps,
  SegmentGroupRootProviderProps,
} from './segment-group.types';
export type {
  SegmentGroupValueChangeDetails,
  UseSegmentGroupContext,
  UseSegmentGroupItemContext,
  UseSegmentGroupProps,
  UseSegmentGroupReturn,
} from '@ark-ui/react/segment-group';
