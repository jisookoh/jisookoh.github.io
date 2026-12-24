import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const tabsSlotRecipe = defineSlotRecipe({
  className: 'tabs',
  slots: ['root', 'list', 'trigger', 'content', 'indicator'],
  base: {
    root: {
      color: 'text',
      width: 'full',
      "&[data-orientation='vertical']": {
        display: 'grid',
        gap: '4',
        gridTemplateColumns: 'auto minmax(0, 1fr)',
      },
      [invalidSelector]: invalidSurfaceStyles,
    },
    list: {
      display: 'flex',
      position: 'relative',
      "&[data-orientation='horizontal']": {
        alignItems: 'stretch',
      },
      "&[data-orientation='vertical']": {
        alignItems: 'stretch',
        flexDirection: 'column',
      },
    },
    trigger: {
      alignItems: 'center',
      borderRadius: 'md',
      color: 'mutedText',
      display: 'inline-flex',
      fontWeight: 'medium',
      justifyContent: 'center',
      minH: '12',
      position: 'relative',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, color, box-shadow',
      transitionTimingFunction: 'out',
      _inactiveHover: {
        bg: 'subtleSurface',
        color: 'text',
      },
      _active: {
        bg: 'neutral.200',
      },
      _focusVisible: {
        boxShadow: 'focus',
        outline: 'none',
        zIndex: 'base',
      },
      '&[data-selected]': {
        color: 'interactive',
      },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: {
        color: 'danger',
        textDecoration: 'underline',
        textDecorationThickness: '2px',
      },
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    content: {
      color: 'text',
      minW: '0',
      outline: 'none',
      py: '4',
      '&[data-selected]': {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'tabContentIn',
        animationTimingFunction: 'out',
      },
      _focusVisible: {
        boxShadow: 'focus',
      },
      _motionReduce: {
        animationDuration: 'instant',
      },
    },
    indicator: {
      bg: 'interactive',
      borderRadius: 'full',
      pointerEvents: 'none',
      '--transition-duration': 'var(--durations-fast)',
      '--transition-timing-function': 'var(--easings-out)',
      "&[data-orientation='horizontal']": {
        bottom: '0',
        height: '2px',
        width: 'var(--width)',
      },
      "&[data-orientation='vertical']": {
        height: 'var(--height)',
        right: '0',
        width: '2px',
      },
      _motionReduce: {
        '--transition-duration': 'var(--durations-instant)',
      },
    },
  },
  variants: {
    variant: {
      line: {
        list: {
          borderBottomColor: 'border',
          borderBottomStyle: 'solid',
          borderBottomWidth: '1px',
          "&[data-orientation='vertical']": {
            borderBottomWidth: '0',
            borderRightColor: 'border',
            borderRightStyle: 'solid',
            borderRightWidth: '1px',
          },
        },
      },
      enclosed: {
        list: {
          bg: 'subtleSurface',
          borderRadius: 'lg',
          gap: '1',
          p: '1',
        },
        trigger: {
          '&[data-selected]': {
            bg: 'surface',
            boxShadow: 'sm',
            color: 'text',
          },
        },
        indicator: {
          display: 'none',
        },
      },
    },
    size: {
      sm: {
        trigger: {
          fontSize: 'sm',
          px: '3',
        },
        content: {
          fontSize: 'sm',
        },
      },
      md: {
        trigger: {
          fontSize: 'md',
          px: '4',
        },
        content: {
          fontSize: 'md',
        },
      },
      lg: {
        trigger: {
          fontSize: 'lg',
          px: '5',
        },
        content: {
          fontSize: 'md',
        },
      },
    },
  },
  defaultVariants: {
    variant: 'line',
    size: 'md',
  },
});
