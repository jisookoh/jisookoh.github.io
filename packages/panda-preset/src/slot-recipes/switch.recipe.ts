import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const switchSlotRecipe = defineSlotRecipe({
  className: 'switch',
  slots: ['root', 'label', 'control', 'thumb', 'hiddenInput'],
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
    label: { fontSize: 'md' },
    control: {
      alignItems: 'center',
      bg: 'neutral.200',
      borderColor: 'border',
      borderRadius: 'full',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'inline-flex',
      flexShrink: '0',
      p: '0.5',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      "&[data-state='checked']": { bg: 'interactive', borderColor: 'interactive' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    thumb: {
      bg: 'surface',
      borderRadius: 'full',
      boxShadow: 'sm',
      transitionDuration: 'fast',
      transitionProperty: 'transform',
      "&[data-state='checked']": { transform: 'translateX(var(--switch-thumb-offset))' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    hiddenInput: {},
  },
  variants: {
    size: {
      sm: {
        control: { height: '6', width: '10', '--switch-thumb-offset': 'var(--spacing-4)' },
        thumb: { height: '4', width: '4' },
        label: { fontSize: 'sm' },
      },
      md: {
        control: { height: '8', width: '12', '--switch-thumb-offset': 'var(--spacing-4)' },
        thumb: { height: '6', width: '6' },
        label: { fontSize: 'md' },
      },
      lg: {
        control: { height: '10', width: '16', '--switch-thumb-offset': 'var(--spacing-6)' },
        thumb: { height: '8', width: '8' },
        label: { fontSize: 'lg' },
      },
    },
  },
  defaultVariants: { size: 'md' },
});
