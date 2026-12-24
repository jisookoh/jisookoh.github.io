import { defineSlotRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const pinInputSlotRecipe = defineSlotRecipe({
  className: 'pin-input',
  slots: ['root', 'label', 'requiredIndicator', 'control', 'input', 'hiddenInput'],
  base: {
    root: {
      color: 'text',
      display: 'grid',
      gap: '2',
      maxW: 'full',
      width: 'full',
      [disabledSelector]: disabledControlStyles,
      [readOnlySelector]: {
        '& [data-part="input"]': readOnlyControlStyles,
      },
    },
    label: {
      fontSize: 'sm',
      fontWeight: 'medium',
      width: 'fit-content',
    },
    requiredIndicator: { color: 'danger', ml: '1' },
    control: {
      alignItems: 'center',
      display: 'flex',
      maxW: 'full',
      overflow: 'visible',
      overscrollBehaviorX: 'contain',
      scrollbarWidth: 'thin',
    },
    input: {
      appearance: 'none',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      caretColor: 'interactive',
      color: 'text',
      flexShrink: '0',
      fontVariantNumeric: 'tabular-nums',
      fontWeight: 'medium',
      outline: 'none',
      textAlign: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      '&[data-filled]': {
        borderColor: 'neutral.400',
      },
      _focusVisible: {
        borderColor: 'focusRing',
        boxShadow: 'focus',
      },
      [disabledSelector]: disabledControlStyles,
      [`${invalidSelector}:not([data-filled])`]: {
        ...invalidSurfaceStyles,
        textDecoration: 'underline',
        textDecorationThickness: '2px',
      },
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    hiddenInput: {},
  },
  variants: {
    size: {
      sm: {
        control: { gap: '1' },
        input: { fontSize: controlFontSize.sm, height: controlHeight.sm, width: controlHeight.sm },
      },
      md: {
        control: { gap: { base: '1', md: '2' } },
        input: { fontSize: controlFontSize.md, height: controlHeight.md, width: controlHeight.md },
      },
      lg: {
        control: { gap: '3' },
        input: { fontSize: controlFontSize.lg, height: controlHeight.lg, width: controlHeight.lg },
      },
    },
    variant: {
      outline: {},
      subtle: {
        input: {
          bg: 'subtleSurface',
          borderColor: 'transparent',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'outline',
  },
});
