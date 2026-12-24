import { defineSlotRecipe } from '@pandacss/dev';
export const scrollAreaSlotRecipe = defineSlotRecipe({
  className: 'scroll-area',
  slots: ['root', 'viewport', 'content', 'scrollbar', 'thumb', 'corner'],
  base: {
    root: {
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      overflow: 'hidden',
    },
    viewport: { maxH: '80', outline: 'none', _focusVisible: { boxShadow: 'focus' } },
    content: { p: '3' },
    scrollbar: {
      bg: 'subtleSurface',
      borderRadius: 'full',
      m: '1',
      '&[data-orientation="vertical"]': { width: '[6px]' },
      '&[data-orientation="horizontal"]': { height: '[6px]' },
    },
    thumb: {
      bg: 'mutedText',
      borderRadius: 'full',
      opacity: '0.6',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, opacity',
      _hover: { opacity: '0.85' },
      '&[data-orientation="vertical"]': { minH: '6', width: 'full' },
      '&[data-orientation="horizontal"]': { height: 'full', minW: '6' },
      '&[data-dragging]': { bg: 'interactive', opacity: '1' },
    },
    corner: { bg: 'subtleSurface' },
  },
  variants: {
    size: { sm: { content: { p: '2' } }, md: {}, lg: { content: { p: '4' } } },
    variant: {
      outline: {},
      subtle: { root: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
