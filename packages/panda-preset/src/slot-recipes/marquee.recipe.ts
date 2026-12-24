import { defineSlotRecipe } from '@pandacss/dev';
export const marqueeSlotRecipe = defineSlotRecipe({
  className: 'marquee',
  slots: ['root', 'viewport', 'content', 'item', 'edge'],
  base: {
    root: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      '&[data-paused] [data-part="content"]': { animationPlayState: 'paused' },
    },
    viewport: { overflow: 'hidden' },
    content: {
      animation:
        'marqueeScroll var(--marquee-duration) linear var(--marquee-delay) var(--marquee-loop-count)',
      '&[data-reverse]': { animationDirection: 'reverse' },
      _motionReduce: { animation: 'none' },
    },
    item: {
      alignItems: 'center',
      display: 'inline-flex',
      gap: '2',
      minH: '12',
      px: '3.5',
      py: '2.5',
      whiteSpace: 'nowrap',
    },
    edge: { height: 'full', width: '6' },
  },
  variants: {
    size: {
      sm: { item: { fontSize: 'xs', gap: '1.5', minH: '9', px: '2.5', py: '1.5' } },
      md: { item: { fontSize: 'sm', gap: '2', minH: '12', px: '3.5', py: '2.5' } },
      lg: { item: { fontSize: 'lg', gap: '3', minH: '16', px: '5', py: '3.5' } },
    },
    variant: {
      outline: {},
      subtle: { root: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
