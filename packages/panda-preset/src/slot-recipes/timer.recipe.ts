import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const timerSlotRecipe = defineSlotRecipe({
  className: 'timer',
  slots: ['root', 'area', 'item', 'separator', 'control', 'actionTrigger'],
  base: {
    root: { color: 'text', display: 'grid', gap: '3', width: 'fit-content' },
    area: { alignItems: 'center', display: 'inline-flex', fontVariantNumeric: 'tabular-nums' },
    item: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'inline-flex',
      fontWeight: 'semibold',
      justifyContent: 'center',
      minW: '12',
      px: '2',
    },
    separator: { color: 'mutedText', fontWeight: 'semibold', px: '1' },
    control: { display: 'flex', flexWrap: 'wrap', gap: '2' },
    actionTrigger: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      display: 'inline-flex',
      fontWeight: 'medium',
      justifyContent: 'center',
      minH: '12',
      px: '3',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      _active: { bg: 'neutral.200' },
      _focusVisible: { borderColor: 'focusRing', boxShadow: 'focus', outline: 'none' },
      _inactiveHover: { bg: 'subtleSurface' },
      [disabledSelector]: disabledControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
  },
  variants: {
    size: {
      sm: { area: { fontSize: 'md' }, item: { minH: '10' }, actionTrigger: { fontSize: 'sm' } },
      md: { area: { fontSize: 'lg' }, item: { minH: '12' }, actionTrigger: { fontSize: 'md' } },
      lg: {
        area: { fontSize: 'xl' },
        item: { minH: '14', minW: '14' },
        actionTrigger: { fontSize: 'lg' },
      },
    },
    variant: {
      outline: {},
      subtle: { item: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
