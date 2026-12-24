'use client';
import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import { createStyledPart, mergeClassNames } from '../../internal';
import * as B from './base-date-picker';
import { DatePickerStyleProvider, useDatePickerStyles } from './date-picker.context';
import { datePickerRecipe } from './date-picker.recipe';
import type * as T from './date-picker.types';

export const DatePickerRoot = forwardRef<HTMLDivElement, T.DatePickerRootProps>(
  function DatePickerRoot({ className, size, variant, ...props }, ref) {
    const styles = datePickerRecipe({ size, variant });
    return (
      <DatePickerStyleProvider value={styles}>
        <B.BaseDatePickerRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </DatePickerStyleProvider>
    );
  },
);
DatePickerRoot.displayName = 'DatePicker.Root';

export const DatePickerRootProvider = forwardRef<HTMLDivElement, T.DatePickerRootProviderProps>(
  function DatePickerRootProvider({ className, size, variant, ...props }, ref) {
    const styles = datePickerRecipe({ size, variant });
    return (
      <DatePickerStyleProvider value={styles}>
        <B.BaseDatePickerRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </DatePickerStyleProvider>
    );
  },
);
DatePickerRootProvider.displayName = 'DatePicker.RootProvider';

const part = <
  E extends HTMLElement,
  P extends { className?: string | undefined },
  K extends string,
>(
  base: ForwardRefExoticComponent<P & RefAttributes<E>>,
  slot: K,
  name: string,
) => createStyledPart<E, P, K>(base, useDatePickerStyles as () => Record<K, string>, slot, name);

export const DatePickerLabel = part(B.BaseDatePickerLabel, 'label', 'DatePicker.Label');
export const DatePickerControl = part(B.BaseDatePickerControl, 'control', 'DatePicker.Control');
export const DatePickerInput = part(B.BaseDatePickerInput, 'input', 'DatePicker.Input');
export const DatePickerTrigger = part(B.BaseDatePickerTrigger, 'trigger', 'DatePicker.Trigger');
export const DatePickerClearTrigger = part(
  B.BaseDatePickerClearTrigger,
  'clearTrigger',
  'DatePicker.ClearTrigger',
);
export const DatePickerValueText = part(
  B.BaseDatePickerValueText,
  'valueText',
  'DatePicker.ValueText',
);
export const DatePickerPositioner = part(
  B.BaseDatePickerPositioner,
  'positioner',
  'DatePicker.Positioner',
);
export const DatePickerContent = part(B.BaseDatePickerContent, 'content', 'DatePicker.Content');
export const DatePickerView = part(B.BaseDatePickerView, 'view', 'DatePicker.View');
export const DatePickerViewControl = part(
  B.BaseDatePickerViewControl,
  'viewControl',
  'DatePicker.ViewControl',
);
export const DatePickerViewTrigger = part(
  B.BaseDatePickerViewTrigger,
  'viewTrigger',
  'DatePicker.ViewTrigger',
);
export const DatePickerPrevTrigger = part(
  B.BaseDatePickerPrevTrigger,
  'prevTrigger',
  'DatePicker.PrevTrigger',
);
export const DatePickerNextTrigger = part(
  B.BaseDatePickerNextTrigger,
  'nextTrigger',
  'DatePicker.NextTrigger',
);
export const DatePickerRangeText = part(
  B.BaseDatePickerRangeText,
  'rangeText',
  'DatePicker.RangeText',
);
export const DatePickerPresetTrigger = part(
  B.BaseDatePickerPresetTrigger,
  'presetTrigger',
  'DatePicker.PresetTrigger',
);
export const DatePickerMonthSelect = part(
  B.BaseDatePickerMonthSelect,
  'monthSelect',
  'DatePicker.MonthSelect',
);
export const DatePickerYearSelect = part(
  B.BaseDatePickerYearSelect,
  'yearSelect',
  'DatePicker.YearSelect',
);
export const DatePickerTable = part(B.BaseDatePickerTable, 'table', 'DatePicker.Table');
export const DatePickerTableHead = part(
  B.BaseDatePickerTableHead,
  'tableHead',
  'DatePicker.TableHead',
);
export const DatePickerTableHeader = part(
  B.BaseDatePickerTableHeader,
  'tableHeader',
  'DatePicker.TableHeader',
);
export const DatePickerTableBody = part(
  B.BaseDatePickerTableBody,
  'tableBody',
  'DatePicker.TableBody',
);
export const DatePickerTableRow = part(B.BaseDatePickerTableRow, 'tableRow', 'DatePicker.TableRow');
export const DatePickerTableCell = part(
  B.BaseDatePickerTableCell,
  'tableCell',
  'DatePicker.TableCell',
);
export const DatePickerTableCellTrigger = part(
  B.BaseDatePickerTableCellTrigger,
  'tableCellTrigger',
  'DatePicker.TableCellTrigger',
);
export const DatePickerWeekNumberHeaderCell = part(
  B.BaseDatePickerWeekNumberHeaderCell,
  'weekNumberHeaderCell',
  'DatePicker.WeekNumberHeaderCell',
);
export const DatePickerWeekNumberCell = part(
  B.BaseDatePickerWeekNumberCell,
  'weekNumberCell',
  'DatePicker.WeekNumberCell',
);
export function DatePickerPortal(props: T.DatePickerPortalProps) {
  return <B.BaseDatePickerPortal {...props} />;
}
DatePickerPortal.displayName = 'DatePicker.Portal';
export const DatePickerContext = B.BaseDatePickerContext;
export const DatePicker = {
  ClearTrigger: DatePickerClearTrigger,
  Content: DatePickerContent,
  Context: DatePickerContext,
  Control: DatePickerControl,
  Input: DatePickerInput,
  Label: DatePickerLabel,
  MonthSelect: DatePickerMonthSelect,
  NextTrigger: DatePickerNextTrigger,
  Portal: DatePickerPortal,
  Positioner: DatePickerPositioner,
  PresetTrigger: DatePickerPresetTrigger,
  PrevTrigger: DatePickerPrevTrigger,
  RangeText: DatePickerRangeText,
  Root: DatePickerRoot,
  RootProvider: DatePickerRootProvider,
  Table: DatePickerTable,
  TableBody: DatePickerTableBody,
  TableCell: DatePickerTableCell,
  TableCellTrigger: DatePickerTableCellTrigger,
  TableHead: DatePickerTableHead,
  TableHeader: DatePickerTableHeader,
  TableRow: DatePickerTableRow,
  Trigger: DatePickerTrigger,
  ValueText: DatePickerValueText,
  View: DatePickerView,
  ViewControl: DatePickerViewControl,
  ViewTrigger: DatePickerViewTrigger,
  WeekNumberCell: DatePickerWeekNumberCell,
  WeekNumberHeaderCell: DatePickerWeekNumberHeaderCell,
  YearSelect: DatePickerYearSelect,
} as const;
