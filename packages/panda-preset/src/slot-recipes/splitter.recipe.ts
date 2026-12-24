import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const splitterSlotRecipe = defineSlotRecipe({
  className: 'splitter',
  slots: ['root', 'panel', 'resizeTrigger', 'resizeTriggerIndicator'],
  base: {
    root: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      minH: '48',
      minW: '0',
    },
    panel: {
      minH: '0',
      minW: '0',
      overflow: 'auto',
      overscrollBehavior: 'contain',
      p: '4',
      _focusWithin: { boxShadow: 'inset 0 0 0 1px token(colors.focusRing)' },
    },
    resizeTrigger: {
      alignItems: 'center',
      bg: 'transparent',
      borderRadius: 'sm',
      display: 'flex',
      flexShrink: '0',
      justifyContent: 'center',
      outline: 'none',
      position: 'relative',
      '&[data-orientation="horizontal"]': { minH: '11', width: '3' },
      '&[data-orientation="vertical"]': { height: '3', minW: '11' },
      _inactiveHover: { bg: 'subtleSurface' },
      _focusVisible: { boxShadow: 'focus' },
      '&[data-dragging]': { bg: 'subtleSurface' },
      [disabledSelector]: disabledControlStyles,
    },
    resizeTriggerIndicator: {
      bg: 'border',
      borderRadius: 'full',
      pointerEvents: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, transform',
      '&[data-orientation="horizontal"]': { height: '10', width: '1' },
      '&[data-orientation="vertical"]': { height: '1', width: '10' },
      '&[data-focus], &[data-dragging]': { bg: 'interactive', transform: 'scale(1.08)' },
      _motionReduce: { transitionDuration: 'instant' },
    },
  },
  variants: {
    density: {
      sm: { panel: { p: '3' }, root: { minH: '40' } },
      md: {},
      lg: { panel: { p: '5' }, root: { minH: '64' } },
    },
    variant: {
      outline: {},
      subtle: { root: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { density: 'md', variant: 'outline' },
});
