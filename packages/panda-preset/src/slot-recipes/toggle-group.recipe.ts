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

export const toggleGroupSlotRecipe = defineSlotRecipe({
  className: 'toggle-group',
  slots: ['root', 'item'],
  base: {
    root: {
      alignItems: 'center',
      bg: 'subtleSurface',
      borderRadius: 'lg',
      display: 'inline-flex',
      gap: '1',
      p: '1',
      "&[data-orientation='vertical']": {
        alignItems: 'stretch',
        flexDirection: 'column',
      },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    item: {
      alignItems: 'center',
      borderRadius: 'md',
      color: 'mutedText',
      display: 'inline-flex',
      fontWeight: 'medium',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, color, box-shadow',
      "&[data-state='on']": {
        bg: 'surface',
        boxShadow: 'sm',
        color: 'text',
        outlineColor: 'interactive',
        outlineStyle: 'solid',
        outlineWidth: '1px',
      },
      _inactiveHover: { color: 'text' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      [disabledSelector]: disabledControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
  },
  variants: {
    size: {
      sm: {
        item: { fontSize: controlFontSize.sm, minH: controlHeight.sm, px: controlPaddingX.sm },
      },
      md: {
        item: { fontSize: controlFontSize.md, minH: controlHeight.md, px: controlPaddingX.md },
      },
      lg: {
        item: { fontSize: controlFontSize.lg, minH: controlHeight.lg, px: controlPaddingX.lg },
      },
    },
  },
  defaultVariants: { size: 'md' },
});
