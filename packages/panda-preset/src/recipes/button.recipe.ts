import { defineRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight, controlPaddingX } from '../shared/control-size';
import {
  disabledSelector,
  inactiveHoverSelector,
  notDisabledSelector,
} from '../shared/state-styles';

const disabledButtonStyles = {
  bg: 'disabledBackground',
  borderColor: 'disabledBackground',
  boxShadow: 'none',
  color: 'disabledText',
  cursor: 'not-allowed',
  opacity: '1',
  transform: 'none',
} as const;

const hoverSelector = `${inactiveHoverSelector}${notDisabledSelector}`;
const activeSelector = `&:is(:active, [data-active])${notDisabledSelector}`;
const focusVisibleSelector = `&:is(:focus-visible, [data-focus-visible])${notDisabledSelector}`;

export const buttonRecipe = defineRecipe({
  className: 'button',
  base: {
    alignItems: 'center',
    borderRadius: 'md',
    display: 'inline-flex',
    fontWeight: 'semibold',
    gap: '2',
    justifyContent: 'center',
    transitionDuration: 'fast',
    transitionProperty: 'background-color, color, border-color, box-shadow',
    transitionTimingFunction: 'out',
    userSelect: 'none',
    [focusVisibleSelector]: {
      boxShadow: 'focus',
    },
    [disabledSelector]: disabledButtonStyles,
    '&[data-loading=true]': {
      cursor: 'progress',
      pointerEvents: 'none',
    },
    '& [data-part=spinner]': {
      animationDuration: '[0.8s]',
      animationIterationCount: 'infinite',
      animationName: 'buttonSpinnerSpin',
      animationTimingFunction: 'linear',
      flexShrink: '0',
      h: '4',
      w: '4',
    },
  },
  variants: {
    visual: {
      solid: {
        bg: 'interactive',
        color: 'onInteractive',
        [hoverSelector]: {
          bg: 'interactiveHover',
        },
        [activeSelector]: {
          bg: 'interactivePressed',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'interactive',
          borderColor: 'interactive',
          color: 'onInteractive',
        },
      },
      outline: {
        bg: 'surface',
        borderColor: 'border',
        borderStyle: 'solid',
        borderWidth: '1px',
        color: 'text',
        [hoverSelector]: {
          bg: 'subtleSurface',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'surface',
          borderColor: 'border',
          color: 'text',
        },
      },
      ghost: {
        bg: 'transparent',
        color: 'text',
        [hoverSelector]: {
          bg: 'subtleSurface',
        },
        [activeSelector]: {
          bg: 'border',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'transparent',
          color: 'text',
        },
      },
      danger: {
        bg: 'danger',
        color: 'neutral.0',
        [hoverSelector]: {
          bg: 'danger.700',
        },
        [activeSelector]: {
          bg: 'danger.700',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'danger',
          borderColor: 'danger',
          color: 'neutral.0',
        },
      },
      primary: {
        bg: 'blue.600',
        color: 'neutral.0',
        [hoverSelector]: {
          bg: 'blue.700',
        },
        [activeSelector]: {
          bg: 'blue.800',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'blue.600',
          borderColor: 'blue.600',
          color: 'neutral.0',
        },
      },
      success: {
        bg: 'success',
        color: 'neutral.0',
        [hoverSelector]: {
          bg: 'success.700',
        },
        [activeSelector]: {
          bg: 'success.700',
        },
        [disabledSelector]: disabledButtonStyles,
        '&[data-loading=true]': {
          bg: 'success',
          borderColor: 'success',
          color: 'neutral.0',
        },
      },
    },
    size: {
      sm: {
        fontSize: 'sm',
        h: controlHeight.sm,
        px: controlPaddingX.sm,
        '& [data-part=spinner]': {
          h: '3.5',
          w: '3.5',
        },
      },
      md: {
        fontSize: controlFontSize.md,
        h: controlHeight.md,
        px: controlPaddingX.md,
      },
      lg: {
        fontSize: controlFontSize.lg,
        h: controlHeight.lg,
        px: controlPaddingX.lg,
        '& [data-part=spinner]': {
          h: '5',
          w: '5',
        },
      },
    },
  },
  defaultVariants: {
    visual: 'solid',
    size: 'md',
  },
});
