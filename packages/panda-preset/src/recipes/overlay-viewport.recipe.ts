import { defineRecipe } from '@pandacss/dev';

// Full-screen layers share one coordinate system. Anchored floating layers keep
// Ark/Floating UI positioning and must not use this recipe.
export const overlayViewportStyles = {
  position: 'fixed',
  top: 'var(--overlay-viewport-top, 0px)',
  left: 'var(--overlay-viewport-left, 0px)',
  right: 'auto',
  bottom: 'auto',
  height: 'var(--overlay-viewport-height, 100dvh)',
  width: 'var(--overlay-viewport-width, 100vw)',
} as const;

export const overlayViewportRecipe = defineRecipe({
  className: 'overlay-viewport',
  base: overlayViewportStyles,
});
