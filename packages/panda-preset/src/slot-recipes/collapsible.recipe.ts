import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const collapsibleSlotRecipe = defineSlotRecipe({
  className: 'collapsible',
  slots: ['root', 'trigger', 'indicator', 'content'],
  base: {
    root: {
      color: 'text',
      width: 'full',
      [invalidSelector]: invalidSurfaceStyles,
    },
    trigger: {
      alignItems: 'center',
      borderRadius: 'md',
      color: 'text',
      display: 'flex',
      fontWeight: 'medium',
      gap: '3',
      justifyContent: 'space-between',
      minH: '12',
      textAlign: 'left',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, color, box-shadow',
      transitionTimingFunction: 'out',
      width: 'full',
      _inactiveHover: { bg: 'subtleSurface' },
      _active: { bg: 'neutral.200' },
      _focusVisible: { boxShadow: 'focus', outline: 'none', position: 'relative', zIndex: 'base' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: {
        color: 'danger',
        textDecoration: 'underline',
        textDecorationThickness: '2px',
      },
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    indicator: {
      alignItems: 'center',
      display: 'inline-flex',
      flexShrink: '0',
      height: '4',
      justifyContent: 'center',
      transitionDuration: 'normal',
      transitionProperty: 'transform',
      transitionTimingFunction: 'out',
      width: '4',
      '& svg': { height: '4', width: '4' },
      "&[data-state='open']": { transform: 'rotate(180deg)' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    content: {
      color: 'mutedText',
      overflow: 'hidden',
      "&[data-state='open']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'accordionSlideDown',
        animationTimingFunction: 'out',
      },
      "&[data-state='closed']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'accordionSlideUp',
        animationTimingFunction: 'in',
      },
      _motionReduce: { animationDuration: 'instant' },
    },
  },
  variants: {
    variant: {
      outline: {
        root: {
          borderColor: 'border',
          borderRadius: 'lg',
          borderStyle: 'solid',
          borderWidth: '1px',
          overflow: 'hidden',
        },
      },
      plain: {},
    },
    size: {
      sm: { trigger: { fontSize: 'sm', px: '3' }, content: { fontSize: 'sm', px: '3', pb: '3' } },
      md: { trigger: { fontSize: 'md', px: '4' }, content: { fontSize: 'md', px: '4', pb: '4' } },
      lg: { trigger: { fontSize: 'lg', px: '5' }, content: { fontSize: 'md', px: '5', pb: '5' } },
    },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
});
