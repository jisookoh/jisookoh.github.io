'use client';

import { forwardRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import { Inbox } from '../../icons';
import { mergeClassNames } from '../../internal';
import { useUiTranslations, type UiTranslations } from '../../locale';
import { tableRecipe } from './table.recipe';
import type * as T from './table.types';

const styles = tableRecipe();

type TableRootStyle = CSSProperties & {
  '--table-max-width'?: string;
};

type TableFixedStyle = CSSProperties & {
  '--table-fixed-offset'?: string;
};

function toCssLength(value: T.TableCssLength | undefined) {
  if (typeof value === 'number') {
    return `${value}px`;
  }

  return value;
}

function getRootStyle(style: CSSProperties | undefined, maxWidth: T.TableCssLength | undefined) {
  const resolvedMaxWidth = toCssLength(maxWidth);

  if (resolvedMaxWidth === undefined) {
    return style;
  }

  return {
    ...style,
    '--table-max-width': resolvedMaxWidth,
  } satisfies TableRootStyle;
}

function getFixedStyle(
  style: CSSProperties | undefined,
  fixedOffset: T.TableCssLength | undefined,
) {
  const resolvedFixedOffset = toCssLength(fixedOffset);

  if (resolvedFixedOffset === undefined) {
    return style;
  }

  return {
    ...style,
    '--table-fixed-offset': resolvedFixedOffset,
  } satisfies TableFixedStyle;
}

function getAlignDataAttribute(align: T.TableAlign | undefined) {
  return align === 'center' || align === 'end' ? align : undefined;
}

function getSortLabel(children: ReactNode, sortLabel: string | undefined, t: UiTranslations) {
  if (sortLabel !== undefined) {
    return sortLabel;
  }

  if (typeof children === 'string') {
    return t.tableSortBy(children);
  }

  return t.tableSort;
}

function CellContent({ children, icon }: { children: ReactNode; icon?: ReactNode | undefined }) {
  return (
    <span className={styles.content} data-part="content">
      {icon !== undefined ? (
        <span aria-hidden={true} className={styles.icon} data-part="icon">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}

export const TableRoot = forwardRef<HTMLDivElement, T.TableRootProps>(function TableRoot(
  { children, className, maxWidth, size = 'md', style, tableProps, ...props },
  ref,
) {
  const { className: tableClassName, style: tableStyle, ...restTableProps } = tableProps ?? {};

  return (
    <div
      {...props}
      data-size={size}
      data-scope="table"
      ref={ref}
      className={mergeClassNames(styles.root, className)}
      style={getRootStyle(style, maxWidth)}
    >
      <table
        {...restTableProps}
        className={mergeClassNames(styles.table, tableClassName)}
        data-part="table"
        style={tableStyle}
      >
        {children}
      </table>
    </div>
  );
});
TableRoot.displayName = 'Table.Root';

export const TableCaption = forwardRef<HTMLTableCaptionElement, T.TableCaptionProps>(
  function TableCaption({ className, ...props }, ref) {
    return (
      <caption
        {...props}
        ref={ref}
        className={mergeClassNames(styles.caption, className)}
        data-part="caption"
      />
    );
  },
);
TableCaption.displayName = 'Table.Caption';

export const TableHead = forwardRef<HTMLTableSectionElement, T.TableHeadProps>(function TableHead(
  { className, ...props },
  ref,
) {
  return (
    <thead
      {...props}
      ref={ref}
      className={mergeClassNames(styles.head, className)}
      data-part="head"
    />
  );
});
TableHead.displayName = 'Table.Head';

export const TableBody = forwardRef<HTMLTableSectionElement, T.TableBodyProps>(function TableBody(
  { className, ...props },
  ref,
) {
  return (
    <tbody
      {...props}
      ref={ref}
      className={mergeClassNames(styles.body, className)}
      data-part="body"
    />
  );
});
TableBody.displayName = 'Table.Body';

export const TableFoot = forwardRef<HTMLTableSectionElement, T.TableFootProps>(function TableFoot(
  { className, ...props },
  ref,
) {
  return (
    <tfoot
      {...props}
      ref={ref}
      className={mergeClassNames(styles.foot, className)}
      data-part="foot"
    />
  );
});
TableFoot.displayName = 'Table.Foot';

export const TableRow = forwardRef<HTMLTableRowElement, T.TableRowProps>(function TableRow(
  { className, ...props },
  ref,
) {
  return (
    <tr {...props} ref={ref} className={mergeClassNames(styles.row, className)} data-part="row" />
  );
});
TableRow.displayName = 'Table.Row';

export const TableHeaderCell = forwardRef<HTMLTableCellElement, T.TableHeaderCellProps>(
  function TableHeaderCell(
    {
      align,
      children,
      className,
      colSpan,
      columnSpan,
      fixed,
      fixedOffset,
      icon,
      onSortClick,
      scope = 'col',
      sortButtonProps,
      sortDirection,
      sortIcon,
      sortLabel,
      style,
      ...props
    },
    ref,
  ) {
    const translations = useUiTranslations();
    const { className: sortButtonClassName, ...restSortButtonProps } = sortButtonProps ?? {};
    const content = <CellContent icon={icon}>{children}</CellContent>;

    return (
      <th
        {...props}
        aria-sort={sortDirection}
        colSpan={colSpan ?? columnSpan}
        data-align={getAlignDataAttribute(align)}
        data-fixed={fixed}
        data-part="header-cell"
        ref={ref}
        scope={scope}
        className={mergeClassNames(styles.headerCell, className)}
        style={getFixedStyle(style, fixedOffset)}
      >
        {onSortClick ? (
          <button
            {...restSortButtonProps}
            aria-label={
              restSortButtonProps['aria-label'] ?? getSortLabel(children, sortLabel, translations)
            }
            className={mergeClassNames(styles.sortButton, sortButtonClassName)}
            type="button"
            onClick={onSortClick}
          >
            {content}
            {sortIcon}
          </button>
        ) : (
          content
        )}
      </th>
    );
  },
);
TableHeaderCell.displayName = 'Table.HeaderCell';

export const TableCell = forwardRef<HTMLTableCellElement, T.TableCellProps>(function TableCell(
  { align, children, className, colSpan, columnSpan, fixed, fixedOffset, icon, style, ...props },
  ref,
) {
  return (
    <td
      {...props}
      colSpan={colSpan ?? columnSpan}
      data-align={getAlignDataAttribute(align)}
      data-fixed={fixed}
      data-part="cell"
      ref={ref}
      className={mergeClassNames(styles.cell, className)}
      style={getFixedStyle(style, fixedOffset)}
    >
      <CellContent icon={icon}>{children}</CellContent>
    </td>
  );
});
TableCell.displayName = 'Table.Cell';

export const TableEmpty = forwardRef<HTMLTableCellElement, T.TableEmptyProps>(function TableEmpty(
  { children, className, colSpan, icon, ...props },
  ref,
) {
  const translations = useUiTranslations();
  return (
    <td
      {...props}
      colSpan={colSpan}
      data-part="empty"
      ref={ref}
      className={mergeClassNames(styles.empty, className)}
    >
      <div className={styles.emptyContent} data-part="empty-content">
        <span aria-hidden={true} className={styles.emptyIcon} data-part="empty-icon">
          {icon ?? <Inbox aria-hidden={true} />}
        </span>
        <span className={styles.emptyText} data-part="empty-text">
          {children ?? translations.tableEmpty}
        </span>
      </div>
    </td>
  );
});
TableEmpty.displayName = 'Table.Empty';

export const Table = {
  Body: TableBody,
  Caption: TableCaption,
  Cell: TableCell,
  Empty: TableEmpty,
  Foot: TableFoot,
  Head: TableHead,
  HeaderCell: TableHeaderCell,
  Root: TableRoot,
  Row: TableRow,
} as const;
