import { defineSlotRecipe } from '@pandacss/dev';

import { overlayViewportStyles } from '../recipes/overlay-viewport.recipe';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const dialogSlotRecipe = defineSlotRecipe({
  className: 'dialog',
  slots: ['trigger', 'backdrop', 'positioner', 'content', 'title', 'description', 'closeTrigger'],
  base: {
    trigger: {
      alignItems: 'center',
      bg: 'interactive',
      borderRadius: 'md',
      color: 'neutral.0',
      display: 'inline-flex',
      fontWeight: 'semibold',
      justifyContent: 'center',
      minH: '12',
      px: '4',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, box-shadow, transform',
      transitionTimingFunction: 'out',
      _inactiveHover: {
        bg: 'interactiveHover',
      },
      _active: {
        bg: 'interactivePressed',
        transform: 'translateY(1px)',
      },
      _focusVisible: {
        boxShadow: 'focus',
        outline: 'none',
      },
      [disabledSelector]: disabledControlStyles,
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    backdrop: {
      ...overlayViewportStyles,
      '--dialog-layer-z-index':
        'calc(var(--z-index, var(--z-index-modal)) + var(--layer-index, 0))',
      bg: 'neutral.950/60',
      zIndex: 'var(--dialog-layer-z-index)',
      "&[data-state='open']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'dialogBackdropIn',
        animationTimingFunction: 'out',
      },
      "&[data-state='closed']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'dialogBackdropOut',
        animationTimingFunction: 'in',
      },
      _motionReduce: {
        animationDuration: 'instant',
      },
    },
    positioner: {
      ...overlayViewportStyles,
      '--dialog-layer-z-index':
        'calc(var(--z-index, var(--z-index-modal)) + var(--layer-index, 0))',
      alignItems: 'center',
      display: 'flex',
      justifyContent: 'center',
      overflowY: 'auto',
      paddingTop: 'max(1rem, env(safe-area-inset-top, 0px))',
      paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
      paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
      paddingLeft: 'max(1rem, env(safe-area-inset-left, 0px))',
      zIndex: 'var(--dialog-layer-z-index)',
    },
    content: {
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderRadius: 'xl',
      borderStyle: 'solid',
      borderWidth: '1px',
      boxShadow: 'lg',
      color: 'text',
      maxH: 'full',
      outline: 'none',
      overflowY: 'auto',
      position: 'relative',
      width: 'full',
      zIndex: 'modal',
      "&[data-state='open']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'dialogContentIn',
        animationTimingFunction: 'out',
      },
      "&[data-state='closed']": {
        animationDuration: 'normal',
        animationFillMode: 'both',
        animationName: 'dialogContentOut',
        animationTimingFunction: 'in',
      },
      _focusVisible: {
        boxShadow: 'focus',
      },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: {
        borderStyle: 'dashed',
      },
      _motionReduce: {
        animationDuration: 'instant',
      },
    },
    title: {
      color: 'text',
      fontSize: 'xl',
      fontWeight: 'semibold',
      lineHeight: 'tight',
      pr: '12',
    },
    description: {
      color: 'mutedText',
      fontSize: 'sm',
      lineHeight: 'relaxed',
      mt: '2',
    },
    closeTrigger: {
      alignItems: 'center',
      borderRadius: 'md',
      color: 'mutedText',
      display: 'inline-flex',
      fontSize: 'xl',
      height: '12',
      justifyContent: 'center',
      lineHeight: 'none',
      minH: '12',
      minW: '12',
      position: 'absolute',
      right: '3',
      top: '3',
      width: '12',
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
      },
      [disabledSelector]: disabledControlStyles,
    },
  },
  variants: {
    size: {
      sm: {
        content: {
          maxW: 'sm',
          p: '5',
        },
      },
      md: {
        content: {
          maxW: 'md',
          p: '6',
        },
      },
      lg: {
        content: {
          maxW: 'lg',
          p: '8',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
