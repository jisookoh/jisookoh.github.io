import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const tooltipSlotRecipe = defineSlotRecipe({
  className: 'tooltip',
  slots: ['arrow', 'arrowTip', 'content', 'positioner', 'trigger'],
  base: {
    trigger: {
      alignItems: 'center',
      borderRadius: 'md',
      cursor: 'help',
      display: 'inline-flex',
      justifyContent: 'center',
      minH: '11',
      minW: '11',
      outline: 'none',
      _focusVisible: { boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
    },
    positioner: { zIndex: 'tooltip' },
    content: {
      bg: 'inverseSurface',
      borderRadius: 'md',
      color: 'inverseText',
      fontSize: 'sm',
      lineHeight: 'tight',
      maxW: 'min(20rem, calc(100vw - 1rem))',
      px: '3',
      py: '2',
      '&[data-state=open]': {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'floatingSurfaceIn',
        animationTimingFunction: 'out',
      },
      '&[data-state=closed]': {
        animationDuration: 'fast',
        animationFillMode: 'both',
        animationName: 'floatingSurfaceOut',
        animationTimingFunction: 'in',
      },
      _motionReduce: { animationDuration: 'instant' },
    },
    arrow: { '--arrow-size': '0.5rem', '--arrow-background': 'var(--colors-inverse-surface)' },
    arrowTip: {},
  },
  variants: {
    size: {
      sm: { content: { fontSize: 'xs', px: '2', py: '1.5' } },
      md: {},
      lg: { content: { fontSize: 'md', px: '3.5', py: '2.5' } },
    },
    variant: {
      solid: {},
      subtle: {
        content: {
          bg: 'elevatedSurface',
          borderColor: 'border',
          borderStyle: 'solid',
          borderWidth: '1px',
          color: 'text',
        },
        arrow: { '--arrow-background': 'var(--colors-elevated-surface)' },
      },
    },
  },
  defaultVariants: { size: 'md', variant: 'solid' },
});
