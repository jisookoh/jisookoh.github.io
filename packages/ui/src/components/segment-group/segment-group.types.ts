import type {
  SegmentGroupContextProps as ArkSegmentGroupContextProps,
  SegmentGroupIndicatorProps as ArkSegmentGroupIndicatorProps,
  SegmentGroupItemContextProps as ArkSegmentGroupItemContextProps,
  SegmentGroupItemControlProps as ArkSegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps as ArkSegmentGroupItemHiddenInputProps,
  SegmentGroupItemProps as ArkSegmentGroupItemProps,
  SegmentGroupItemTextProps as ArkSegmentGroupItemTextProps,
  SegmentGroupLabelProps as ArkSegmentGroupLabelProps,
  SegmentGroupRootProps as ArkSegmentGroupRootProps,
  SegmentGroupRootProviderProps as ArkSegmentGroupRootProviderProps,
} from '@ark-ui/react/segment-group';
import type { StyledPrimitiveProps } from '../../internal';
import type { SegmentGroupVariants } from './segment-group.recipe';
export type SegmentGroupRootProps = StyledPrimitiveProps<
  ArkSegmentGroupRootProps,
  SegmentGroupVariants
>;
export type SegmentGroupRootProviderProps = StyledPrimitiveProps<
  ArkSegmentGroupRootProviderProps,
  SegmentGroupVariants
>;
export type SegmentGroupLabelProps = StyledPrimitiveProps<ArkSegmentGroupLabelProps>;
export type SegmentGroupItemProps = StyledPrimitiveProps<ArkSegmentGroupItemProps>;
export type SegmentGroupItemControlProps = StyledPrimitiveProps<ArkSegmentGroupItemControlProps>;
export type SegmentGroupItemTextProps = StyledPrimitiveProps<ArkSegmentGroupItemTextProps>;
export type SegmentGroupItemHiddenInputProps =
  StyledPrimitiveProps<ArkSegmentGroupItemHiddenInputProps>;
export type SegmentGroupIndicatorProps = StyledPrimitiveProps<ArkSegmentGroupIndicatorProps>;
export type SegmentGroupContextProps = ArkSegmentGroupContextProps;
export type SegmentGroupItemContextProps = ArkSegmentGroupItemContextProps;
