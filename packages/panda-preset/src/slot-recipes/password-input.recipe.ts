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

export const passwordInputSlotRecipe = defineSlotRecipe({
  className: 'password-input',
  slots: ['root', 'label', 'control', 'input', 'visibilityTrigger', 'indicator'],
  base: {
    root: {
      color: 'text',
      display: 'grid',
      gap: '2',
      width: 'full',
      [invalidSelector]: invalidSurfaceStyles,
    },
    label: { fontSize: 'sm', fontWeight: 'medium' },
    control: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'flex',
      transitionDuration: 'fast',
      transitionProperty: 'border-color, box-shadow',
      _focusWithin: { borderColor: 'focusRing', boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    input: { bg: 'transparent', color: 'text', flex: '1', minW: '0', outline: 'none' },
    visibilityTrigger: {
      alignItems: 'center',
      borderRadius: 'sm',
      color: 'mutedText',
      display: 'inline-flex',
      flexShrink: '0',
      height: '10',
      justifyContent: 'center',
      width: '10',
      _inactiveHover: { bg: 'subtleSurface', color: 'text' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      [disabledSelector]: disabledControlStyles,
    },
    indicator: {
      alignItems: 'center',
      display: 'inline-flex',
      justifyContent: 'center',
      '& svg': { height: '5', width: '5' },
    },
  },
  variants: {
    size: {
      sm: {
        control: { minH: controlHeight.sm, px: controlPaddingX.sm },
        input: { fontSize: controlFontSize.sm },
      },
      md: {
        control: { minH: controlHeight.md, px: controlPaddingX.md },
        input: { fontSize: controlFontSize.md },
      },
      lg: {
        control: { minH: controlHeight.lg, px: controlPaddingX.lg },
        input: { fontSize: controlFontSize.lg },
      },
    },
  },
  defaultVariants: { size: 'md' },
});
