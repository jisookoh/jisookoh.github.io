import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const radioGroupSlotRecipe = defineSlotRecipe({
  className: 'radio-group',
  slots: ['root', 'label', 'item', 'itemControl', 'itemText', 'itemHiddenInput', 'indicator'],
  base: {
    root: {
      alignItems: 'flex-start',
      color: 'text',
      display: 'flex',
      flexDirection: 'column',
      gap: '2',
      justifyContent: 'flex-start',
      "&[data-orientation='horizontal']": {
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '4',
      },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    label: { fontSize: 'sm', fontWeight: 'medium', lineHeight: 'normal', userSelect: 'none' },
    item: {
      alignItems: 'center',
      cursor: 'pointer',
      display: 'inline-flex',
      gap: '2',
      minH: '11',
      userSelect: 'none',
      width: 'fit-content',
      [disabledSelector]: disabledControlStyles,
    },
    itemControl: {
      alignItems: 'center',
      bg: 'transparent',
      borderColor: 'border',
      borderRadius: 'full',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'inline-flex',
      flexShrink: '0',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'border-color, border-width, outline-color, transform',
      "&[data-state='checked']": {
        borderColor: 'interactive',
        borderWidth: '5px',
      },
      '&[data-active]': { transform: 'scale(0.94)' },
      '&[data-focus-visible]': {
        outlineColor: 'focusRing',
        outlineOffset: '2px',
        outlineStyle: 'solid',
        outlineWidth: '2px',
      },
      _motionReduce: { transitionDuration: 'instant' },
    },
    itemText: { fontSize: 'sm', lineHeight: 'normal', userSelect: 'none' },
    itemHiddenInput: {},
    indicator: {
      display: 'none',
    },
  },
  variants: {
    size: {
      sm: { itemControl: { height: '4', width: '4' }, itemText: { fontSize: 'xs' } },
      md: { itemControl: { height: '5', width: '5' }, itemText: { fontSize: 'sm' } },
      lg: { itemControl: { height: '6', width: '6' }, itemText: { fontSize: 'md' } },
    },
  },
  defaultVariants: { size: 'md' },
});
