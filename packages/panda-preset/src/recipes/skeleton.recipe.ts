import { defineRecipe } from '@pandacss/dev';

export const skeletonRecipe = defineRecipe({
  className: 'skeleton',
  base: {
    '&[data-loading=true]': {
      color: 'transparent',
      cursor: 'default',
      isolation: 'isolate',
      overflow: 'hidden',
      pointerEvents: 'none',
      position: 'relative',
      userSelect: 'none',
      visibility: 'hidden',
      '&::after': {
        animationDirection: 'alternate',
        animationDuration: 'skeleton',
        animationIterationCount: 'infinite',
        animationName: 'skeletonPulse',
        animationTimingFunction: 'inOut',
        backgroundColor: 'skeletonBackground',
        borderRadius: 'inherit',
        content: "''",
        inset: '0',
        position: 'absolute',
        visibility: 'visible',
      },
      _motionReduce: {
        '&::after': {
          animation: 'none',
        },
      },
    },
  },
  variants: {
    animation: {
      none: {
        '&[data-loading=true]::after': {
          animation: 'none',
        },
      },
      pulse: {},
    },
    shape: {
      circle: {
        '&[data-loading=true]': {
          borderRadius: 'full',
        },
      },
      rounded: {
        '&[data-loading=true]': {
          borderRadius: 'sm',
        },
      },
      square: {
        '&[data-loading=true]': {
          borderRadius: 'none',
        },
      },
    },
  },
  defaultVariants: {
    animation: 'pulse',
  },
});
