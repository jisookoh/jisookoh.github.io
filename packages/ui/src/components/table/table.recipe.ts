import { sva } from '@repo/styled-system/css';

export const tableRecipe = sva({
  slots: [
    'root',
    'table',
    'caption',
    'head',
    'body',
    'foot',
    'row',
    'headerCell',
    'cell',
    'content',
    'icon',
    'sortButton',
    'empty',
    'emptyContent',
    'emptyIcon',
    'emptyText',
  ],
  base: {
    root: {
      maxW: 'full',
      overflowX: 'auto',
      // scrollbarGutter: 'stable',
      w: 'full',
      '&[data-size=sm] [data-part=header-cell]': {
        h: '[36px]',
        px: '4',
      },
      '&[data-size=sm] [data-part=cell]': {
        h: '[44px]',
        px: '4',
      },
      '&[data-size=lg] [data-part=header-cell]': {
        h: '[48px]',
        px: '6',
      },
      '&[data-size=lg] [data-part=cell]': {
        h: '[60px]',
        px: '6',
      },
    },
    table: {
      borderCollapse: 'separate',
      borderSpacing: '0',
      color: 'text',
      fontSize: 'sm',
      minW: 'var(--table-max-width, 100%)',
      tableLayout: 'auto',
      w: 'full',
    },
    caption: {
      color: 'mutedText',
      fontSize: 'sm',
      lineHeight: 'normal',
      py: '3',
      textAlign: 'start',
    },
    head: {
      bg: 'neutral.50',
    },
    body: {},
    foot: {
      bg: 'neutral.50',
    },
    row: {
      '&[data-selected=true]': {
        bg: 'primary.50',
      },
    },
    headerCell: {
      bg: 'neutral.50',
      borderBottomColor: 'border',
      borderBottomStyle: 'solid',
      borderBottomWidth: '1px',
      color: 'mutedText',
      fontWeight: 'medium',
      h: '[42px]',
      lineHeight: 'normal',
      px: '4',
      py: '2',
      textAlign: 'start',
      verticalAlign: 'middle',
      whiteSpace: 'nowrap',
      '&[data-align=center]': {
        textAlign: 'center',
      },
      '&[data-align=end]': {
        textAlign: 'right',
      },
      '&[data-fixed]': {
        position: 'sticky',
        zIndex: 'sticky',
      },
      '&[data-fixed=left]': {
        boxShadow: '[1px 0 0 var(--colors-border)]',
        left: 'var(--table-fixed-offset, 0px)',
      },
      '&[data-fixed=right]': {
        boxShadow: '[-1px 0 0 var(--colors-border)]',
        right: 'var(--table-fixed-offset, 0px)',
      },
      '&[data-align=center] [data-part=content]': {
        justifyContent: 'center',
      },
      '&[data-align=end] [data-part=content]': {
        justifyContent: 'flex-end',
      },
    },
    cell: {
      bg: 'surface',
      borderBottomColor: 'border',
      borderBottomStyle: 'solid',
      borderBottomWidth: '1px',
      fontVariantNumeric: 'tabular-nums',
      h: '[52px]',
      lineHeight: 'normal',
      px: '4',
      py: '2',
      textAlign: 'start',
      verticalAlign: 'middle',
      whiteSpace: 'nowrap',
      '&[data-align=center]': {
        textAlign: 'center',
      },
      '&[data-align=end]': {
        textAlign: 'right',
      },
      '&[data-fixed]': {
        position: 'sticky',
        zIndex: 'base',
      },
      '&[data-fixed=left]': {
        boxShadow: '[1px 0 0 var(--colors-border)]',
        left: 'var(--table-fixed-offset, 0px)',
      },
      '&[data-fixed=right]': {
        boxShadow: '[-1px 0 0 var(--colors-border)]',
        right: 'var(--table-fixed-offset, 0px)',
      },
      '&[data-align=center] [data-part=content]': {
        justifyContent: 'center',
      },
      '&[data-align=end] [data-part=content]': {
        justifyContent: 'flex-end',
      },
    },
    content: {
      alignItems: 'center',
      display: 'inline-flex',
      gap: '2',
      minW: '0',
      verticalAlign: 'middle',
    },
    icon: {
      alignItems: 'center',
      color: 'interactive',
      display: 'inline-flex',
      flexShrink: '0',
      h: '4',
      justifyContent: 'center',
      w: '4',
      '& svg': {
        h: '4',
        w: '4',
      },
    },
    sortButton: {
      alignItems: 'center',
      appearance: 'none',
      bg: '[transparent]',
      borderWidth: '0',
      borderRadius: 'sm',
      color: '[inherit]',
      cursor: 'pointer',
      display: 'inline-flex',
      fontFamily: 'inherit',
      fontSize: '[inherit]',
      fontWeight: '[inherit]',
      gap: '2',
      lineHeight: '[inherit]',
      minH: '8',
      outline: 'none',
      p: '0',
      textAlign: 'inherit',
      _focusVisible: {
        boxShadow: 'focus',
      },
      _inactiveHover: {
        color: 'text',
      },
    },
    empty: {
      bg: 'surface',
      p: '6',
      textAlign: 'center',
    },
    emptyContent: {
      alignItems: 'center',
      color: 'mutedText',
      display: 'flex',
      flexDirection: 'column',
      gap: '3',
      justifyContent: 'center',
    },
    emptyIcon: {
      alignItems: 'center',
      color: 'mutedText',
      display: 'inline-flex',
      h: '12',
      justifyContent: 'center',
      w: '12',
      '& svg': {
        h: '6',
        w: '6',
      },
    },
    emptyText: {
      fontSize: 'sm',
    },
  },
});

export type TableClassNames = ReturnType<typeof tableRecipe>;
