import { defineSlotRecipe } from '@pandacss/dev';
export const swapSlotRecipe = defineSlotRecipe({
  className: 'swap',
  slots: ['root', 'indicator'],
  base: {
    root: { verticalAlign: 'middle' },
    indicator: {
      alignItems: 'center',
      justifyContent: 'center',
      transitionDuration: 'fast',
      transitionProperty: 'opacity, transform',
      '&[data-state="open"]': { opacity: '1' },
      '&[data-state="closed"]': { opacity: '0', transform: 'scale(0.96)' },
      _motionReduce: { transitionDuration: 'instant' },
    },
  },
  variants: {
    size: { sm: { indicator: { fontSize: 'sm' } }, md: {}, lg: { indicator: { fontSize: 'lg' } } },
  },
  defaultVariants: { size: 'md' },
});
