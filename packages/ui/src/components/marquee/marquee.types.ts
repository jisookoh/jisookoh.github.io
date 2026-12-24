import type {
  MarqueeContentProps as Content,
  MarqueeContextProps as Context,
  MarqueeEdgeProps as Edge,
  MarqueeItemProps as Item,
  MarqueeRootProps as Root,
  MarqueeRootProviderProps as RootProvider,
  MarqueeViewportProps as Viewport,
} from '@ark-ui/react/marquee';
import type { StyledPrimitiveProps } from '../../internal';
import type { MarqueeVariants } from './marquee.recipe';
export type MarqueeRootProps = StyledPrimitiveProps<Root, MarqueeVariants>;
export type MarqueeRootProviderProps = StyledPrimitiveProps<RootProvider, MarqueeVariants>;
export type MarqueeViewportProps = StyledPrimitiveProps<Viewport>;
export type MarqueeContentProps = StyledPrimitiveProps<Content>;
export type MarqueeItemProps = StyledPrimitiveProps<Item>;
export type MarqueeEdgeProps = StyledPrimitiveProps<Edge>;
export type MarqueeContextProps = Context;
