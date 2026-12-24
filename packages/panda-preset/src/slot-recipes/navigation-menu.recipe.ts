import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

const interactivePart = {
  alignItems: 'center',
  borderRadius: 'md',
  color: 'mutedText',
  display: 'inline-flex',
  fontWeight: 'medium',
  gap: '2',
  justifyContent: 'center',
  minH: '11',
  outline: 'none',
  position: 'relative',
  textDecoration: 'none',
  transitionDuration: 'fast',
  transitionProperty: 'background-color, color, box-shadow',
  transitionTimingFunction: 'out',
  whiteSpace: 'nowrap',
  _inactiveHover: {
    bg: 'subtleSurface',
    color: 'text',
  },
  _active: {
    bg: 'neutral.200',
  },
  _focusVisible: {
    boxShadow: 'focus',
    color: 'text',
    zIndex: 'base',
  },
  [disabledSelector]: disabledControlStyles,
  [invalidSelector]: {
    textDecoration: 'underline',
    textDecorationColor: 'danger',
    textDecorationThickness: '2px',
  },
  [readOnlySelector]: readOnlyControlStyles,
  _motionReduce: {
    transitionDuration: 'instant',
  },
} as const;

export const navigationMenuSlotRecipe = defineSlotRecipe({
  className: 'navigation-menu',
  slots: [
    'root',
    'list',
    'item',
    'trigger',
    'itemIndicator',
    'link',
    'content',
    'indicator',
    'viewportPositioner',
    'viewport',
    'arrow',
  ],
  base: {
    root: {
      color: 'text',
      maxW: 'full',
      position: 'relative',
      width: 'fit-content',
      [invalidSelector]: invalidSurfaceStyles,
    },
    list: {
      alignItems: 'center',
      display: 'flex',
      flexWrap: 'nowrap',
      gap: '1',
      maxW: 'full',
      p: '1',
      position: 'relative',
      "&[data-orientation='vertical']": {
        alignItems: 'stretch',
        flexDirection: 'column',
      },
    },
    item: {
      flexShrink: '0',
      minW: '0',
      position: 'relative',
      "&[data-state='open']": {
        zIndex: 'base',
      },
    },
    trigger: {
      ...interactivePart,
      cursor: 'pointer',
      "&[data-state='open']": {
        bg: 'subtleSurface',
        color: 'text',
      },
    },
    itemIndicator: {
      color: 'interactive',
      display: 'inline-flex',
      pointerEvents: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'opacity, transform',
      transitionTimingFunction: 'out',
      '& svg': { height: '4', width: '4' },
      "&[data-state='closed']": {
        opacity: '0',
        transform: 'rotate(-90deg)',
      },
      "&[data-state='open']": {
        opacity: '1',
        transform: 'rotate(0deg)',
      },
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    link: {
      ...interactivePart,
      cursor: 'pointer',
      '&[data-current]': {
        color: 'interactive',
        fontWeight: 'semibold',
        textDecoration: 'underline',
        textDecorationThickness: '2px',
        textUnderlineOffset: '4px',
      },
    },
    content: {
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      boxShadow: 'md',
      color: 'text',
      display: 'grid',
      gap: '2',
      left: '0',
      maxH: 'min(70vh, 32rem)',
      maxW: 'min(28rem, calc(100vw - 2.5rem))',
      minW: 'min(18rem, calc(100vw - 2.5rem))',
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      p: '4',
      position: 'absolute',
      top: 'calc(100% + 0.5rem)',
      width: 'max-content',
      zIndex: 'dropdown',
      '[data-part="viewport"] &': {
        borderWidth: '0',
        boxShadow: 'none',
        left: 'auto',
        position: 'relative',
        top: 'auto',
        width: 'full',
      },
      "&[data-state='open']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'navigationMenuContentIn',
        animationTimingFunction: 'out',
      },
      "&[data-state='closed']": {
        animationDuration: 'fast',
        animationFillMode: 'both',
        animationName: 'navigationMenuContentOut',
        animationTimingFunction: 'in',
      },
      _motionReduce: {
        animationDuration: 'instant',
        scrollBehavior: 'auto',
      },
    },
    indicator: {
      bg: 'interactive',
      borderRadius: 'full',
      bottom: '0',
      height: '2px',
      left: 'var(--trigger-x, 0px)',
      pointerEvents: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'left, top, width, height, opacity',
      transitionTimingFunction: 'out',
      width: 'var(--trigger-width, 0px)',
      "&[data-state='closed']": {
        opacity: '0',
      },
      "&[data-orientation='vertical']": {
        bottom: 'auto',
        height: 'var(--trigger-height, 0px)',
        left: 'auto',
        right: '0',
        top: 'var(--trigger-y, 0px)',
        width: '2px',
      },
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    viewportPositioner: {
      left: '0',
      maxW: 'calc(100vw - 1.25rem)',
      position: 'absolute',
      top: 'calc(100% + 0.5rem)',
      transform: 'translate3d(var(--viewport-x, 0px), 0, 0)',
      zIndex: 'dropdown',
      "&[data-orientation='vertical']": {
        left: 'calc(100% + 0.5rem)',
        top: '0',
        transform: 'translate3d(0, var(--viewport-y, 0px), 0)',
      },
    },
    viewport: {
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderRadius: 'xl',
      borderStyle: 'solid',
      borderWidth: '1px',
      boxShadow: 'md',
      height: 'min(var(--viewport-height), 70vh)',
      maxH: '70vh',
      maxW: 'calc(100vw - 1.25rem)',
      overflow: 'hidden auto',
      position: 'relative',
      transitionDuration: 'normal',
      transitionProperty: 'width, height, opacity, transform',
      transitionTimingFunction: 'out',
      width: 'min(var(--viewport-width), calc(100vw - 1.25rem))',
      "&[data-state='closed']": {
        opacity: '0',
        transform: 'translateY(-0.25rem) scale(0.98)',
      },
      "&[data-state='open']": {
        opacity: '1',
        transform: 'translateY(0) scale(1)',
      },
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    arrow: {
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderLeftStyle: 'solid',
      borderLeftWidth: '1px',
      borderTopStyle: 'solid',
      borderTopWidth: '1px',
      height: '3',
      pointerEvents: 'none',
      transform: 'rotate(45deg)',
      width: '3',
    },
  },
  variants: {
    variant: {
      outline: {
        list: {
          bg: 'surface',
          borderColor: 'border',
          borderRadius: 'lg',
          borderStyle: 'solid',
          borderWidth: '1px',
        },
      },
      subtle: {
        list: {
          bg: 'subtleSurface',
          borderRadius: 'lg',
        },
      },
    },
    size: {
      sm: {
        trigger: {
          fontSize: 'sm',
          px: '3',
        },
        link: {
          fontSize: 'sm',
          px: '3',
        },
        content: {
          fontSize: 'sm',
          p: '3',
        },
      },
      md: {
        trigger: {
          fontSize: 'md',
          px: '4',
        },
        link: {
          fontSize: 'md',
          px: '4',
        },
        content: {
          fontSize: 'md',
          p: '4',
        },
      },
      lg: {
        trigger: {
          fontSize: 'lg',
          px: '5',
        },
        link: {
          fontSize: 'lg',
          px: '5',
        },
        content: {
          fontSize: 'md',
          p: '5',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'outline',
  },
});
