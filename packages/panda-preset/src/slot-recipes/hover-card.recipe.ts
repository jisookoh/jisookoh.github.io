import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const hoverCardSlotRecipe = defineSlotRecipe({
  className: 'hover-card',
  slots: ['arrow', 'arrowTip', 'content', 'positioner', 'trigger'],
  base: {
    trigger: {
      borderRadius: 'sm',
      color: 'interactive',
      cursor: 'pointer',
      display: 'inline-flex',
      minH: '11',
      outline: 'none',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
      _inactiveHover: { color: 'interactiveHover' },
      _focusVisible: { boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
    },
    positioner: {
      '--hover-card-layer-z-index':
        'calc(var(--z-index, var(--z-index-dropdown)) + var(--layer-index, 0))',
      zIndex: 'var(--hover-card-layer-z-index)',
    },
    content: {
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      boxShadow: 'md',
      color: 'text',
      maxH: 'min(24rem, var(--available-height))',
      maxW: 'calc(100vw - 1rem)',
      outline: 'none',
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      '&[data-state=open]': {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'floatingSurfaceIn',
      },
      '&[data-state=closed]': {
        animationDuration: 'fast',
        animationFillMode: 'both',
        animationName: 'floatingSurfaceOut',
      },
      _motionReduce: { animationDuration: 'instant', scrollBehavior: 'auto' },
    },
    arrow: { '--arrow-size': '0.625rem', '--arrow-background': 'var(--colors-elevated-surface)' },
    arrowTip: { borderColor: 'border', borderStyle: 'solid', borderWidth: '1px 0 0 1px' },
  },
  variants: {
    size: {
      sm: { content: { fontSize: 'sm', maxW: 'xs', p: '4' }, trigger: { fontSize: 'sm' } },
      md: { content: { fontSize: 'sm', maxW: 'sm', p: '5' } },
      lg: { content: { fontSize: 'md', maxW: 'md', p: '6' }, trigger: { fontSize: 'md' } },
    },
    variant: {
      outline: {},
      subtle: { content: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
