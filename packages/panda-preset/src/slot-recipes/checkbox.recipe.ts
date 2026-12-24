import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const checkboxSlotRecipe = defineSlotRecipe({
  className: 'checkbox',
  slots: ['root', 'group', 'label', 'control', 'indicator', 'hiddenInput'],
  base: {
    root: {
      alignItems: 'center',
      color: 'text',
      cursor: 'pointer',
      display: 'inline-flex',
      gap: '3',
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    group: { display: 'grid', gap: '3' },
    label: { fontSize: 'md' },
    control: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'sm',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'inline-flex',
      flexShrink: '0',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      "&[data-state='checked'], &[data-state='indeterminate']": {
        bg: 'interactive',
        borderColor: 'interactive',
        color: 'surface',
      },
      '&[data-focus-visible]': { boxShadow: 'focus', outline: 'none' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    indicator: {
      alignItems: 'center',
      display: 'inline-flex',
      justifyContent: 'center',
      '&[hidden]': { display: 'none' },
      '& svg': { height: '4', width: '4' },
    },
    hiddenInput: {},
  },
  variants: {
    size: {
      sm: { control: { height: '5', width: '5' }, label: { fontSize: 'sm' } },
      md: { control: { height: '6', width: '6' }, label: { fontSize: 'md' } },
      lg: { control: { height: '8', width: '8' }, label: { fontSize: 'lg' } },
    },
  },
  defaultVariants: { size: 'md' },
});
