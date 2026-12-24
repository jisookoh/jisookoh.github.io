import { defineSlotRecipe } from '@pandacss/dev';

import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

export const angleSliderSlotRecipe = defineSlotRecipe({
  className: 'angle-slider',
  slots: ['root', 'label', 'control', 'thumb', 'markerGroup', 'marker', 'valueText', 'hiddenInput'],
  base: {
    root: {
      color: 'text',
      display: 'grid',
      gap: '3',
      justifyItems: 'center',
      width: 'fit-content',
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: {
        '& [data-part="control"]': readOnlyControlStyles,
      },
    },
    label: { fontSize: 'sm', fontWeight: 'medium' },
    control: {
      '--angle-slider-size': 'var(--sizes-24)',
      '--angle-slider-border-width': '4px',
      '--angle-slider-inner-size':
        'calc(var(--angle-slider-size) - var(--angle-slider-border-width) * 2)',
      '--angle-slider-thumb-size': 'var(--sizes-3)',
      '--angle-slider-track-inset': 'var(--spacing-1)',
      '--angle-slider-marker-inset': '0.375rem',
      bg: 'elevatedSurface',
      borderColor: 'border',
      borderRadius: 'full',
      borderStyle: 'solid',
      borderWidth: 'var(--angle-slider-border-width)',
      height: 'var(--angle-slider-size)',
      position: 'relative',
      touchAction: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      userSelect: 'none',
      width: 'var(--angle-slider-size)',
      _focusWithin: { borderColor: 'focusRing', boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    thumb: {
      bg: 'surface',
      borderColor: 'interactive',
      borderRadius: 'full',
      borderStyle: 'solid',
      borderWidth: '2px',
      boxShadow: 'sm',
      cursor: 'grab',
      height: 'var(--angle-slider-thumb-size)',
      left: 'calc(50% - var(--angle-slider-thumb-size) / 2)',
      position: 'absolute',
      top: 'var(--angle-slider-track-inset)',
      transformOrigin:
        '50% calc(var(--angle-slider-inner-size) / 2 - var(--angle-slider-track-inset))',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow, scale',
      width: 'var(--angle-slider-thumb-size)',
      _active: { cursor: 'grabbing' },
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      [disabledSelector]: disabledControlStyles,
      [readOnlySelector]: { cursor: 'default' },
      _motionReduce: { transitionDuration: 'instant' },
    },
    markerGroup: {
      inset: '0',
      pointerEvents: 'none',
      position: 'absolute',
    },
    marker: {
      bg: 'mutedText',
      borderRadius: 'full',
      height: '1.5',
      left: 'calc(50% - 1px)',
      position: 'absolute',
      top: 'var(--angle-slider-marker-inset)',
      transformOrigin:
        '50% calc(var(--angle-slider-inner-size) / 2 - var(--angle-slider-marker-inset))',
      width: '0.5',
      '&[data-state="under-value"]': { bg: 'interactive' },
      '&[data-state="at-value"]': { bg: 'interactive' },
    },
    valueText: {
      color: 'mutedText',
      fontVariantNumeric: 'tabular-nums',
      textAlign: 'center',
    },
    hiddenInput: {},
  },
  variants: {
    size: {
      sm: {
        control: {
          '--angle-slider-size': 'var(--sizes-20)',
          '--angle-slider-thumb-size': '0.625rem',
        },
        valueText: { fontSize: 'sm' },
      },
      md: {},
      lg: {
        control: {
          '--angle-slider-size': 'var(--sizes-28)',
          '--angle-slider-thumb-size': '0.875rem',
        },
        valueText: { fontSize: 'lg' },
      },
    },
    variant: {
      outline: {},
      subtle: { control: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
