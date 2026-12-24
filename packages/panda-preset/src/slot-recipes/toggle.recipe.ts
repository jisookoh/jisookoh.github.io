import { defineSlotRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight, controlPaddingX } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const toggleSlotRecipe = defineSlotRecipe({
  className: 'toggle',
  slots: ['root', 'indicator'],
  base: {
    root: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      display: 'inline-flex',
      fontWeight: 'medium',
      gap: '2',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      "&[data-state='on']": { bg: 'interactive', borderColor: 'interactive', color: 'surface' },
      _inactiveHover: { bg: 'subtleSurface' },
      _active: { bg: 'neutral.200' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    indicator: {
      alignItems: 'center',
      display: 'inline-flex',
      justifyContent: 'center',
      '& svg': { height: '4', width: '4' },
    },
  },
  variants: {
    size: {
      sm: {
        root: { fontSize: controlFontSize.sm, minH: controlHeight.sm, px: controlPaddingX.sm },
      },
      md: {
        root: { fontSize: controlFontSize.md, minH: controlHeight.md, px: controlPaddingX.md },
      },
      lg: {
        root: { fontSize: controlFontSize.lg, minH: controlHeight.lg, px: controlPaddingX.lg },
      },
    },
  },
  defaultVariants: { size: 'md' },
});
