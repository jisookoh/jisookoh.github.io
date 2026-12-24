import type {
  ScrollAreaContentProps as Content,
  ScrollAreaContextProps as Context,
  ScrollAreaCornerProps as Corner,
  ScrollAreaRootProps as Root,
  ScrollAreaRootProviderProps as RootProvider,
  ScrollAreaScrollbarProps as Scrollbar,
  ScrollAreaThumbProps as Thumb,
  ScrollAreaViewportProps as Viewport,
} from '@ark-ui/react/scroll-area';
import type { StyledPrimitiveProps } from '../../internal';
import type { ScrollAreaVariants } from './scroll-area.recipe';
export type ScrollAreaRootProps = StyledPrimitiveProps<Root, ScrollAreaVariants>;
export type ScrollAreaRootProviderProps = StyledPrimitiveProps<RootProvider, ScrollAreaVariants>;
export type ScrollAreaViewportProps = StyledPrimitiveProps<Viewport>;
export type ScrollAreaContentProps = StyledPrimitiveProps<Content>;
export type ScrollAreaScrollbarProps = StyledPrimitiveProps<Scrollbar>;
export type ScrollAreaThumbProps = StyledPrimitiveProps<Thumb>;
export type ScrollAreaCornerProps = StyledPrimitiveProps<Corner>;
export type ScrollAreaContextProps = Context;
