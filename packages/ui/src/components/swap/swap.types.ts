import type {
  SwapIndicatorProps as Indicator,
  SwapRootProps as Root,
  SwapRootProviderProps as RootProvider,
} from '@ark-ui/react/swap';
import type { StyledPrimitiveProps } from '../../internal';
import type { SwapVariants } from './swap.recipe';
export type SwapRootProps = StyledPrimitiveProps<Root, SwapVariants>;
export type SwapRootProviderProps = StyledPrimitiveProps<RootProvider, SwapVariants>;
export type SwapIndicatorProps = StyledPrimitiveProps<Indicator>;
