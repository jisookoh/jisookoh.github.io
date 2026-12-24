'use client';
export {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaContext,
  ScrollAreaCorner,
  ScrollAreaRoot,
  ScrollAreaRootProvider,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from './scroll-area';
export { useScrollArea, useScrollAreaContext } from './base-scroll-area';
export { scrollAreaRecipe } from './scroll-area.recipe';
export type { ScrollAreaVariants } from './scroll-area.recipe';
export type {
  ScrollAreaContentProps,
  ScrollAreaContextProps,
  ScrollAreaCornerProps,
  ScrollAreaRootProps,
  ScrollAreaRootProviderProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from './scroll-area.types';
export type {
  ScrollAreaElementIds,
  ScrollAreaScrollToDetails,
  ScrollAreaScrollToEdge,
  ScrollAreaScrollToEdgeDetails,
  ScrollAreaScrollbarState,
  UseScrollAreaContext,
  UseScrollAreaProps,
  UseScrollAreaReturn,
} from '@ark-ui/react/scroll-area';
