import type * as ArkCarousel from '@ark-ui/react/carousel';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { CarouselVariants } from './carousel.recipe';

export type CarouselRootProps = RecipeProps<ArkCarousel.CarouselRootProps, CarouselVariants>;
export type CarouselRootProviderProps = RecipeProps<
  ArkCarousel.CarouselRootProviderProps,
  CarouselVariants
>;
export type CarouselItemGroupProps = StyledPrimitiveProps<ArkCarousel.CarouselItemGroupProps>;
export type CarouselItemProps = StyledPrimitiveProps<ArkCarousel.CarouselItemProps>;
export type CarouselControlProps = StyledPrimitiveProps<ArkCarousel.CarouselControlProps>;
export type CarouselPrevTriggerProps = StyledPrimitiveProps<ArkCarousel.CarouselPrevTriggerProps>;
export type CarouselNextTriggerProps = StyledPrimitiveProps<ArkCarousel.CarouselNextTriggerProps>;
export type CarouselIndicatorGroupProps =
  StyledPrimitiveProps<ArkCarousel.CarouselIndicatorGroupProps>;
export type CarouselIndicatorProps = StyledPrimitiveProps<ArkCarousel.CarouselIndicatorProps>;
export type CarouselAutoplayTriggerProps =
  StyledPrimitiveProps<ArkCarousel.CarouselAutoplayTriggerProps>;
export type CarouselAutoplayIndicatorProps =
  StyledPrimitiveProps<ArkCarousel.CarouselAutoplayIndicatorProps>;
export type CarouselProgressTextProps = StyledPrimitiveProps<ArkCarousel.CarouselProgressTextProps>;
export type CarouselContextProps = ArkCarousel.CarouselContextProps;
