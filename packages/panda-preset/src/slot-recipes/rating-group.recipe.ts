import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const ratingGroupSlotRecipe = defineSlotRecipe({
  className: 'rating-group',
  slots: ['root', 'label', 'control', 'item', 'hiddenInput'],
  base: {
    root: {
      color: 'text',
      display: 'grid',
      gap: '2',
      width: 'fit-content',
      [invalidSelector]: invalidSurfaceStyles,
    },
    label: { fontSize: 'sm', fontWeight: 'medium' },
    control: {
      alignItems: 'center',
      display: 'flex',
      gap: '1',
      [disabledSelector]: disabledControlStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    item: {
      alignItems: 'center',
      borderColor: 'transparent',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'mutedText',
      cursor: 'pointer',
      display: 'inline-flex',
      fontWeight: 'medium',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow, color, transform',
      '& svg': { fill: 'currentColor', height: '5', width: '5' },
      _active: { transform: 'scale(0.94)' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      _inactiveHover: { bg: 'subtleSurface', color: 'text' },
      '&[data-highlighted]': { color: 'interactive' },
      '&[data-checked]': {
        borderColor: 'interactive',
        boxShadow: 'inset 0 0 0 1px var(--colors-interactive)',
      },
      '&[data-half]': { borderStyle: 'dashed' },
      [disabledSelector]: disabledControlStyles,
      [readOnlySelector]: { cursor: 'default' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    hiddenInput: {},
  },
  variants: {
    size: {
      sm: { item: { fontSize: 'sm', height: '10', width: '10' } },
      md: { item: { fontSize: 'md', height: '12', width: '12' } },
      lg: { item: { fontSize: 'lg', height: '14', width: '14' } },
    },
    variant: {
      outline: {},
      subtle: { item: { bg: 'subtleSurface', borderRadius: 'sm' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
