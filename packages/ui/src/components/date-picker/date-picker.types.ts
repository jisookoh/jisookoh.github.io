import type * as A from '@ark-ui/react/date-picker';
import type { PortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { DatePickerVariants } from './date-picker.recipe';
export type DatePickerRootProps = RecipeProps<A.DatePickerRootProps, DatePickerVariants>;
export type DatePickerRootProviderProps = RecipeProps<
  A.DatePickerRootProviderProps,
  DatePickerVariants
>;
export type DatePickerLabelProps = StyledPrimitiveProps<A.DatePickerLabelProps>;
export type DatePickerControlProps = StyledPrimitiveProps<A.DatePickerControlProps>;
export type DatePickerInputProps = StyledPrimitiveProps<A.DatePickerInputProps>;
export type DatePickerTriggerProps = StyledPrimitiveProps<A.DatePickerTriggerProps>;
export type DatePickerClearTriggerProps = StyledPrimitiveProps<A.DatePickerClearTriggerProps>;
export type DatePickerValueTextProps = StyledPrimitiveProps<A.DatePickerValueTextProps>;
export type DatePickerPositionerProps = StyledPrimitiveProps<A.DatePickerPositionerProps>;
export type DatePickerContentProps = StyledPrimitiveProps<A.DatePickerContentProps>;
export type DatePickerViewProps = StyledPrimitiveProps<A.DatePickerViewProps>;
export type DatePickerViewControlProps = StyledPrimitiveProps<A.DatePickerViewControlProps>;
export type DatePickerViewTriggerProps = StyledPrimitiveProps<A.DatePickerViewTriggerProps>;
export type DatePickerPrevTriggerProps = StyledPrimitiveProps<A.DatePickerPrevTriggerProps>;
export type DatePickerNextTriggerProps = StyledPrimitiveProps<A.DatePickerNextTriggerProps>;
export type DatePickerRangeTextProps = StyledPrimitiveProps<A.DatePickerRangeTextProps>;
export type DatePickerPresetTriggerProps = StyledPrimitiveProps<A.DatePickerPresetTriggerProps>;
export type DatePickerMonthSelectProps = StyledPrimitiveProps<A.DatePickerMonthSelectProps>;
export type DatePickerYearSelectProps = StyledPrimitiveProps<A.DatePickerYearSelectProps>;
export type DatePickerTableProps = StyledPrimitiveProps<A.DatePickerTableProps>;
export type DatePickerTableHeadProps = StyledPrimitiveProps<A.DatePickerTableHeadProps>;
export type DatePickerTableHeaderProps = StyledPrimitiveProps<A.DatePickerTableHeaderProps>;
export type DatePickerTableBodyProps = StyledPrimitiveProps<A.DatePickerTableBodyProps>;
export type DatePickerTableRowProps = StyledPrimitiveProps<A.DatePickerTableRowProps>;
export type DatePickerTableCellProps = StyledPrimitiveProps<A.DatePickerTableCellProps>;
export type DatePickerTableCellTriggerProps =
  StyledPrimitiveProps<A.DatePickerTableCellTriggerProps>;
export type DatePickerWeekNumberHeaderCellProps =
  StyledPrimitiveProps<A.DatePickerWeekNumberHeaderCellProps>;
export type DatePickerWeekNumberCellProps = StyledPrimitiveProps<A.DatePickerWeekNumberCellProps>;
export type DatePickerContextProps = A.DatePickerContextProps;
export type DatePickerPortalProps = PropsWithChildren<PortalProps>;
