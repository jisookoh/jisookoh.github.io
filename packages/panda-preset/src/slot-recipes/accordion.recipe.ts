import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const accordionSlotRecipe = defineSlotRecipe({
  className: 'accordion',
  slots: ['root', 'item', 'itemTrigger', 'itemContent', 'itemIndicator'],
  base: {
    root: {
      color: 'text',
      width: 'full',
      "&[data-orientation='horizontal']": {
        display: 'flex',
        flexDirection: 'row',
        height: '[15rem]',
        overflowX: 'auto',
      },
    },
    item: {
      position: 'relative',
      "&[data-orientation='horizontal']": {
        display: 'flex',
        flexDirection: 'row',
        flexShrink: '0',
        borderBottomWidth: '0',
        borderInlineEndColor: 'border',
        borderInlineEndStyle: 'solid',
        borderInlineEndWidth: '1px',
        _last: {
          borderInlineEndWidth: '0',
        },
      },
      [disabledSelector]: {
        opacity: '0.64',
      },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: {
        borderStyle: 'dashed',
      },
    },
    itemTrigger: {
      alignItems: 'center',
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
      "&[data-orientation='horizontal']": {
        alignItems: 'center',
        flexDirection: 'row',
        flexShrink: '0',
        height: 'full',
        justifyContent: 'space-between',
        minW: '11',
        px: '2.5',
        py: '4',
        textOrientation: 'mixed',
        width: 'auto',
        writingMode: 'vertical-rl',
      },
      _inactiveHover: {
        bg: 'subtleSurface',
      },
      _active: {
        bg: 'neutral.200',
      },
      _focusVisible: {
        boxShadow: 'focus',
        outline: 'none',
        position: 'relative',
        zIndex: 'base',
      },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: {
        color: 'danger',
      },
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    itemIndicator: {
      alignItems: 'center',
      display: 'inline-flex',
      flexShrink: '0',
      height: '4',
      justifyContent: 'center',
      transitionDuration: 'normal',
      transitionProperty: 'transform',
      transitionTimingFunction: 'out',
      width: '4',
      '& svg': {
        height: '4',
        width: '4',
      },
      "&[data-state='open']": {
        transform: 'rotate(180deg)',
      },
      "&[data-orientation='horizontal']": {
        transform: 'rotate(-90deg)',
      },
      "&[data-orientation='horizontal'][data-state='open']": {
        transform: 'rotate(90deg)',
      },
      _motionReduce: {
        transitionDuration: 'instant',
      },
    },
    itemContent: {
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
      "&[data-orientation='horizontal']": {
        flexShrink: '0',
        padding: '0',
        overflow: 'hidden',
        '& > *': {
          boxSizing: 'border-box',
          width: '[15rem]',
        },
        "&[data-state='open']": {
          animationDuration: 'normal',
          animationFillMode: 'both',
          animationName: 'accordionSlideRight',
          animationTimingFunction: 'out',
        },
        "&[data-state='closed']": {
          animationDuration: 'normal',
          animationFillMode: 'both',
          animationName: 'accordionSlideLeft',
          animationTimingFunction: 'in',
        },
      },
      _motionReduce: {
        animationDuration: 'instant',
      },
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
        item: {
          borderBottomColor: 'border',
          borderBottomStyle: 'solid',
          borderBottomWidth: '1px',
          _last: {
            borderBottomWidth: '0',
          },
        },
      },
      plain: {
        item: {
          borderBottomColor: 'border',
          borderBottomStyle: 'solid',
          borderBottomWidth: '1px',
        },
      },
    },
    size: {
      sm: {
        itemTrigger: {
          fontSize: 'sm',
          px: '3',
        },
        itemContent: {
          fontSize: 'sm',
          px: '3',
          pb: '3',
          "&[data-orientation='horizontal']": {
            padding: '0',
            '& > *': {
              paddingBlock: '3',
              paddingInline: '3',
            },
          },
        },
      },
      md: {
        itemTrigger: {
          fontSize: 'md',
          px: '4',
        },
        itemContent: {
          fontSize: 'md',
          px: '4',
          pb: '4',
          "&[data-orientation='horizontal']": {
            padding: '0',
            '& > *': {
              paddingBlock: '4',
              paddingInline: '4',
            },
          },
        },
      },
      lg: {
        itemTrigger: {
          fontSize: 'lg',
          px: '5',
        },
        itemContent: {
          fontSize: 'md',
          px: '5',
          pb: '5',
          "&[data-orientation='horizontal']": {
            padding: '0',
            '& > *': {
              paddingBlock: '5',
              paddingInline: '5',
            },
          },
        },
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});
