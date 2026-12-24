import { defineSlotRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight, controlPaddingX } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const segmentGroupSlotRecipe = defineSlotRecipe({
  className: 'segment-group',
  slots: ['root', 'label', 'item', 'itemControl', 'itemText', 'itemHiddenInput', 'indicator'],
  base: {
    root: {
      color: 'text',
      display: 'inline-grid',
      gap: '1',
      gridAutoFlow: 'column',
      position: 'relative',
      "&[data-orientation='vertical']": {
        gridAutoFlow: 'row',
      },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    label: { gridColumn: '1 / -1', fontSize: 'sm', fontWeight: 'medium', px: '2', py: '1' },
    item: {
      cursor: 'pointer',
      display: 'grid',
      position: 'relative',
      [disabledSelector]: disabledControlStyles,
    },
    itemControl: {
      borderRadius: 'md',
      gridArea: '1 / 1',
      transitionDuration: 'fast',
      transitionProperty: 'background-color',
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
    },
    itemText: {
      alignItems: 'center',
      color: 'mutedText',
      display: 'inline-flex',
      fontWeight: 'medium',
      gridArea: '1 / 1',
      justifyContent: 'center',
      px: '3',
      pointerEvents: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'color',
      zIndex: '[1]',
      "&[data-state='checked']": { color: 'text', fontWeight: 'semibold' },
    },
    itemHiddenInput: {},
    indicator: {
      left: 'var(--left)',
      pointerEvents: 'none',
      position: 'absolute',
      width: 'var(--width)',
    },
  },
  variants: {
    size: {
      sm: {
        item: { minH: controlHeight.sm },
        itemText: { fontSize: controlFontSize.sm, px: controlPaddingX.sm },
      },
      md: {
        item: { minH: controlHeight.md },
        itemText: { fontSize: controlFontSize.md, px: controlPaddingX.md },
      },
      lg: {
        item: { minH: controlHeight.lg },
        itemText: { fontSize: controlFontSize.lg, px: controlPaddingX.lg },
      },
    },
    variant: {
      pill: {
        root: { bg: 'subtleSurface', borderRadius: 'lg', p: '1' },
        itemControl: {
          "&:hover:not([data-state='checked'])": {
            bg: 'neutral.200',
            _dark: { bg: 'neutral.700' },
          },
        },
        indicator: {
          bg: 'surface',
          borderRadius: 'md',
          boxShadow: 'sm',
          height: 'var(--height)',
          top: 'var(--top)',
        },
      },
      underline: {
        root: {
          borderBottomColor: 'border',
          borderBottomStyle: 'solid',
          borderBottomWidth: '1px',
          gap: '6',
          "&[data-orientation='vertical']": {
            borderBottomWidth: '0',
            borderRightColor: 'border',
            borderRightStyle: 'solid',
            borderRightWidth: '1px',
            gap: '1',
          },
        },
        itemText: {
          "&[data-orientation='vertical']": {
            justifyContent: 'flex-start',
          },
        },
        indicator: {
          bg: 'interactive',
          borderRadius: 'none',
          bottom: '[-1px]',
          height: '[2px]',
          "&[data-orientation='vertical']": {
            bottom: 'auto',
            height: 'var(--height)',
            left: 'auto',
            right: '[-1px]',
            top: 'var(--top)',
            width: '[2px]',
          },
        },
      },
    },
  },
  defaultVariants: { size: 'md', variant: 'pill' },
});
