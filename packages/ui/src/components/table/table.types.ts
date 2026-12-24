import type {
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  CSSProperties,
  MouseEventHandler,
  ReactNode,
} from 'react';

export type TableSize = 'lg' | 'md' | 'sm';
export type TableAlign = 'center' | 'end' | 'start';
export type TableFixedSide = 'left' | 'right';
export type TableSortDirection = 'ascending' | 'descending' | 'none';
export type TableCssLength = CSSProperties['width'];

export interface TableRootProps extends ComponentPropsWithoutRef<'div'> {
  maxWidth?: TableCssLength;
  size?: TableSize;
  tableProps?: Omit<ComponentPropsWithoutRef<'table'>, 'children'>;
}

export type TableCaptionProps = ComponentPropsWithoutRef<'caption'>;
export type TableHeadProps = ComponentPropsWithoutRef<'thead'>;
export type TableBodyProps = ComponentPropsWithoutRef<'tbody'>;
export type TableFootProps = ComponentPropsWithoutRef<'tfoot'>;
export type TableRowProps = ComponentPropsWithoutRef<'tr'>;

interface TableCellSharedProps {
  align?: TableAlign;
  columnSpan?: number;
  fixed?: TableFixedSide;
  fixedOffset?: TableCssLength;
  icon?: ReactNode;
}

export interface TableHeaderCellProps
  extends Omit<ComponentPropsWithoutRef<'th'>, 'align'>, TableCellSharedProps {
  onSortClick?: MouseEventHandler<HTMLButtonElement>;
  sortButtonProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick' | 'type'>;
  sortDirection?: TableSortDirection;
  sortIcon?: ReactNode;
  sortLabel?: string;
}

export interface TableCellProps
  extends Omit<ComponentPropsWithoutRef<'td'>, 'align'>, TableCellSharedProps {}

export interface TableEmptyProps extends Omit<ComponentPropsWithoutRef<'td'>, 'children'> {
  children?: ReactNode;
  colSpan: number;
  icon?: ReactNode;
}
