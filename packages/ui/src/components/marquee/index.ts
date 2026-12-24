'use client';
export {
  Marquee,
  MarqueeContent,
  MarqueeContext,
  MarqueeEdge,
  MarqueeItem,
  MarqueeRoot,
  MarqueeRootProvider,
  MarqueeViewport,
} from './marquee';
export { useMarquee, useMarqueeContext } from './base-marquee';
export { marqueeRecipe } from './marquee.recipe';
export type { MarqueeVariants } from './marquee.recipe';
export type {
  MarqueeContentProps,
  MarqueeContextProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeRootProps,
  MarqueeRootProviderProps,
  MarqueeViewportProps,
} from './marquee.types';
export type {
  MarqueePauseStatusDetails,
  MarqueeSide,
  UseMarqueeContext,
  UseMarqueeProps,
  UseMarqueeReturn,
} from '@ark-ui/react/marquee';
