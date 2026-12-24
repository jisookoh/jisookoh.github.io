'use client';

import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

import { createStyledPart, mergeClassNames } from '../../internal';
import * as Base from './base-carousel';
import { CarouselStyleProvider, useCarouselStyles } from './carousel.context';
import { carouselRecipe } from './carousel.recipe';
import type * as Types from './carousel.types';

export const CarouselRoot = forwardRef<HTMLDivElement, Types.CarouselRootProps>(
  function CarouselRoot({ className, size, variant, ...props }, ref) {
    const styles = carouselRecipe({ size, variant });
    return (
      <CarouselStyleProvider value={styles}>
        <Base.BaseCarouselRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </CarouselStyleProvider>
    );
  },
);
CarouselRoot.displayName = 'Carousel.Root';

export const CarouselRootProvider = forwardRef<HTMLDivElement, Types.CarouselRootProviderProps>(
  function CarouselRootProvider({ className, size, variant, ...props }, ref) {
    const styles = carouselRecipe({ size, variant });
    return (
      <CarouselStyleProvider value={styles}>
        <Base.BaseCarouselRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </CarouselStyleProvider>
    );
  },
);
CarouselRootProvider.displayName = 'Carousel.RootProvider';

function styledPart<
  TElement extends HTMLElement,
  TProps extends { className?: string | undefined },
  TSlot extends keyof ReturnType<typeof carouselRecipe>,
>(
  component: ForwardRefExoticComponent<TProps & RefAttributes<TElement>>,
  slot: TSlot,
  displayName: string,
) {
  return createStyledPart(
    component,
    useCarouselStyles as () => Record<TSlot, string>,
    slot,
    displayName,
  );
}

export const CarouselItemGroup = styledPart(
  Base.BaseCarouselItemGroup,
  'itemGroup',
  'Carousel.ItemGroup',
);
export const CarouselItem = styledPart(Base.BaseCarouselItem, 'item', 'Carousel.Item');
export const CarouselControl = styledPart(Base.BaseCarouselControl, 'control', 'Carousel.Control');
export const CarouselPrevTrigger = styledPart(
  Base.BaseCarouselPrevTrigger,
  'prevTrigger',
  'Carousel.PrevTrigger',
);
export const CarouselNextTrigger = styledPart(
  Base.BaseCarouselNextTrigger,
  'nextTrigger',
  'Carousel.NextTrigger',
);
export const CarouselIndicatorGroup = styledPart(
  Base.BaseCarouselIndicatorGroup,
  'indicatorGroup',
  'Carousel.IndicatorGroup',
);
export const CarouselIndicator = styledPart(
  Base.BaseCarouselIndicator,
  'indicator',
  'Carousel.Indicator',
);
export const CarouselAutoplayTrigger = styledPart(
  Base.BaseCarouselAutoplayTrigger,
  'autoplayTrigger',
  'Carousel.AutoplayTrigger',
);
export const CarouselAutoplayIndicator = styledPart(
  Base.BaseCarouselAutoplayIndicator,
  'autoplayIndicator',
  'Carousel.AutoplayIndicator',
);
export const CarouselProgressText = styledPart(
  Base.BaseCarouselProgressText,
  'progressText',
  'Carousel.ProgressText',
);
export const CarouselContext = Base.BaseCarouselContext;

export const Carousel = {
  AutoplayIndicator: CarouselAutoplayIndicator,
  AutoplayTrigger: CarouselAutoplayTrigger,
  Context: CarouselContext,
  Control: CarouselControl,
  Indicator: CarouselIndicator,
  IndicatorGroup: CarouselIndicatorGroup,
  Item: CarouselItem,
  ItemGroup: CarouselItemGroup,
  NextTrigger: CarouselNextTrigger,
  PrevTrigger: CarouselPrevTrigger,
  ProgressText: CarouselProgressText,
  Root: CarouselRoot,
  RootProvider: CarouselRootProvider,
} as const;
