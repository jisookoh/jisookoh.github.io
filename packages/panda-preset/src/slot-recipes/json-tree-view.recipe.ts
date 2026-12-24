import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const jsonTreeViewSlotRecipe = defineSlotRecipe({
  className: 'json-tree-view',
  slots: ['root', 'tree'],
  base: {
    root: { color: 'text', display: 'grid', gap: '2', minW: '0' },
    tree: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      fontFamily: 'mono',
      lineHeight: 'relaxed',
      maxH: '24rem',
      minW: '0',
      outline: 'none',
      overflow: 'auto',
      overscrollBehavior: 'contain',
      p: '2',
      whiteSpace: 'nowrap',
      _focusVisible: { boxShadow: 'focus' },
      '& [data-part="branch-control"], & [data-part="item"]': {
        alignItems: 'center',
        borderRadius: 'md',
        display: 'flex',
        gap: '1',
        minH: '10',
        outline: 'none',
        px: '2',
      },
      '& [data-part="branch-control"][data-focus], & [data-part="item"][data-focus]': {
        bg: 'subtleSurface',
        boxShadow: 'focus',
      },
      '& [data-part="branch-control"][data-selected], & [data-part="item"][data-selected]': {
        fontWeight: 'semibold',
        textDecoration: 'underline',
        textDecorationThickness: '2px',
      },
      [`& [data-part="branch-control"]${disabledSelector}, & [data-part="item"]${disabledSelector}`]:
        disabledControlStyles,
      '& [data-part="branch-indicator"]': {
        alignItems: 'center',
        color: 'mutedText',
        display: 'inline-flex',
        justifyContent: 'center',
        minH: '10',
        minW: '10',
        transitionDuration: 'fast',
        transitionProperty: 'transform',
      },
      '& [data-part="branch-indicator"][data-state="open"]': { transform: 'rotate(90deg)' },
      '& [data-part="branch-content"]': {
        display: 'grid',
        paddingInlineStart: '4',
        position: 'relative',
      },
      '& [data-part="branch-indent-guide"]': {
        bg: 'border',
        bottom: '0',
        left: '2',
        position: 'absolute',
        top: '0',
        width: '1px',
      },
      '& [data-kind="key"]': { color: 'interactive', fontWeight: 'medium' },
      '& [data-kind="colon"]': { color: 'mutedText', marginInlineEnd: '1' },
      '& [data-type="string"]': { color: 'success' },
      '& [data-type="number"]': { color: 'warning' },
      '& [data-type="boolean"], & [data-type="null"]': {
        color: 'mutedText',
        fontStyle: 'italic',
      },
      _motionReduce: {
        '& [data-part="branch-indicator"]': { transitionDuration: 'instant' },
      },
    },
  },
  variants: {
    size: {
      sm: { tree: { fontSize: 'xs' } },
      md: { tree: { fontSize: 'sm' } },
      lg: { tree: { fontSize: 'md', p: '3' } },
    },
    variant: {
      outline: {},
      subtle: { tree: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
