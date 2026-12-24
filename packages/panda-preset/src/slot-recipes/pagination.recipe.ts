import { defineSlotRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
} from '../shared/state-styles';

export const paginationSlotRecipe = defineSlotRecipe({
  className: 'pagination',
  slots: ['root', 'item', 'ellipsis', 'firstTrigger', 'prevTrigger', 'nextTrigger', 'lastTrigger'],
  base: {
    root: {
      alignItems: 'center',
      color: 'text',
      display: 'flex',
      flexWrap: 'nowrap',
      gap: '1',
      maxW: 'full',
      overflowX: 'auto',
      overscrollBehaviorX: 'contain',
      [invalidSelector]: invalidSurfaceStyles,
    },
    item: {
      alignItems: 'center',
      borderRadius: 'md',
      color: 'text',
      display: 'inline-flex',
      flexShrink: '0',
      fontWeight: 'medium',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, color, box-shadow',
      transitionTimingFunction: 'out',
      _inactiveHover: { bg: 'subtleSurface' },
      _active: { bg: 'neutral.200' },
      _focusVisible: { boxShadow: 'focus', outline: 'none', position: 'relative', zIndex: 'base' },
      '&[data-selected]': { bg: 'interactive', color: 'surface', fontWeight: 'semibold' },
      [disabledSelector]: disabledControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    ellipsis: {
      alignItems: 'center',
      color: 'mutedText',
      display: 'inline-flex',
      flexShrink: '0',
      justifyContent: 'center',
    },
    firstTrigger: { flexShrink: '0' },
    prevTrigger: { flexShrink: '0' },
    nextTrigger: { flexShrink: '0' },
    lastTrigger: { flexShrink: '0' },
  },
  variants: {
    variant: {
      outline: {
        root: {
          borderColor: 'border',
          borderRadius: 'lg',
          borderStyle: 'solid',
          borderWidth: '1px',
          p: '1',
        },
      },
      plain: {},
    },
    size: {
      sm: {
        item: { fontSize: controlFontSize.sm, minH: controlHeight.sm, minW: controlHeight.sm },
        ellipsis: {
          fontSize: controlFontSize.sm,
          minH: controlHeight.sm,
          minW: controlHeight.sm,
        },
      },
      md: {
        item: { fontSize: controlFontSize.md, minH: controlHeight.md, minW: controlHeight.md },
        ellipsis: {
          fontSize: controlFontSize.md,
          minH: controlHeight.md,
          minW: controlHeight.md,
        },
      },
      lg: {
        item: { fontSize: controlFontSize.lg, minH: controlHeight.lg, minW: controlHeight.lg },
        ellipsis: {
          fontSize: controlFontSize.lg,
          minH: controlHeight.lg,
          minW: controlHeight.lg,
        },
      },
    },
  },
  compoundVariants: [
    {
      variant: 'outline',
      css: {
        firstTrigger: { borderRadius: 'md' },
        prevTrigger: { borderRadius: 'md' },
        nextTrigger: { borderRadius: 'md' },
        lastTrigger: { borderRadius: 'md' },
      },
    },
  ],
  defaultVariants: { variant: 'outline', size: 'md' },
});
