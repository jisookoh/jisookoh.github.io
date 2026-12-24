import { defineSlotRecipe } from '@pandacss/dev';

export const progressSlotRecipe = defineSlotRecipe({
  className: 'progress',
  slots: [
    'root',
    'label',
    'valueText',
    'track',
    'range',
    'circle',
    'circleTrack',
    'circleRange',
    'view',
  ],
  base: {
    root: { color: 'text', display: 'grid', gap: '2', width: 'full' },
    label: { fontSize: 'sm', fontWeight: 'medium' },
    valueText: { color: 'mutedText', fontSize: 'sm', fontVariantNumeric: 'tabular-nums' },
    track: {
      bg: 'neutral.200',
      borderRadius: 'full',
      height: '2',
      overflow: 'hidden',
      width: 'full',
      '&[data-state="indeterminate"]': { bg: 'neutral.200' },
    },
    range: {
      bg: 'interactive',
      borderRadius: 'full',
      height: 'full',
      minW: '1',
      transitionDuration: 'normal',
      transitionProperty: 'width, height',
      '&[data-state="indeterminate"]': {
        animation: 'progressIndeterminate 1.2s ease-in-out infinite',
      },
      _motionReduce: { animation: 'none', transitionDuration: 'instant' },
    },
    circle: { '--size': '5rem', '--thickness': '0.5rem', display: 'block' },
    circleTrack: { stroke: 'border' },
    circleRange: {
      stroke: 'interactive',
      strokeLinecap: 'round',
      transitionDuration: 'normal',
      transitionProperty: 'stroke-dashoffset',
      _motionReduce: { transitionDuration: 'instant' },
    },
    view: { fontSize: 'sm' },
  },
  variants: {
    size: {
      sm: { track: { height: '1' }, circle: { '--size': '3rem', '--thickness': '0.25rem' } },
      md: {},
      lg: { track: { height: '3' }, circle: { '--size': '7rem', '--thickness': '0.625rem' } },
    },
    variant: {
      neutral: {},
      success: { range: { bg: 'success' }, circleRange: { stroke: 'success' } },
      warning: { range: { bg: 'warning' }, circleRange: { stroke: 'warning' } },
      danger: { range: { bg: 'danger' }, circleRange: { stroke: 'danger' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'neutral' },
});
