'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseRatingGroupContext,
  BaseRatingGroupControl,
  BaseRatingGroupHiddenInput,
  BaseRatingGroupItem,
  BaseRatingGroupItemContext,
  BaseRatingGroupLabel,
  BaseRatingGroupRoot,
  BaseRatingGroupRootProvider,
} from './base-rating-group';
import { RatingGroupStyleProvider, useRatingGroupStyles } from './rating-group.context';
import { ratingGroupRecipe } from './rating-group.recipe';
import type {
  RatingGroupControlProps,
  RatingGroupHiddenInputProps,
  RatingGroupItemProps,
  RatingGroupLabelProps,
  RatingGroupRootProps,
  RatingGroupRootProviderProps,
} from './rating-group.types';

export const RatingGroupRoot = forwardRef<HTMLDivElement, RatingGroupRootProps>(
  function RatingGroupRoot({ className, size, variant, ...props }, ref) {
    const s = ratingGroupRecipe({ size, variant });

    return (
      <RatingGroupStyleProvider value={s}>
        <BaseRatingGroupRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </RatingGroupStyleProvider>
    );
  },
);
RatingGroupRoot.displayName = 'RatingGroup.Root';

export const RatingGroupRootProvider = forwardRef<HTMLDivElement, RatingGroupRootProviderProps>(
  function RatingGroupRootProvider({ className, size, variant, ...props }, ref) {
    const s = ratingGroupRecipe({ size, variant });

    return (
      <RatingGroupStyleProvider value={s}>
        <BaseRatingGroupRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </RatingGroupStyleProvider>
    );
  },
);
RatingGroupRootProvider.displayName = 'RatingGroup.RootProvider';

export const RatingGroupLabel = forwardRef<HTMLLabelElement, RatingGroupLabelProps>(
  function RatingGroupLabel({ className, ...props }, ref) {
    const s = useRatingGroupStyles();

    return (
      <BaseRatingGroupLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
RatingGroupLabel.displayName = 'RatingGroup.Label';

export const RatingGroupControl = forwardRef<HTMLDivElement, RatingGroupControlProps>(
  function RatingGroupControl({ className, ...props }, ref) {
    const s = useRatingGroupStyles();

    return (
      <BaseRatingGroupControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
RatingGroupControl.displayName = 'RatingGroup.Control';

export const RatingGroupItem = forwardRef<HTMLSpanElement, RatingGroupItemProps>(
  function RatingGroupItem({ className, ...props }, ref) {
    const s = useRatingGroupStyles();

    return (
      <BaseRatingGroupItem {...props} ref={ref} className={mergeClassNames(s.item, className)} />
    );
  },
);
RatingGroupItem.displayName = 'RatingGroup.Item';

export const RatingGroupHiddenInput = forwardRef<HTMLInputElement, RatingGroupHiddenInputProps>(
  function RatingGroupHiddenInput({ className, ...props }, ref) {
    const s = useRatingGroupStyles();

    return (
      <BaseRatingGroupHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
RatingGroupHiddenInput.displayName = 'RatingGroup.HiddenInput';

export const RatingGroupContext = BaseRatingGroupContext;
export const RatingGroupItemContext = BaseRatingGroupItemContext;

export const RatingGroup = {
  Context: RatingGroupContext,
  Control: RatingGroupControl,
  HiddenInput: RatingGroupHiddenInput,
  Item: RatingGroupItem,
  ItemContext: RatingGroupItemContext,
  Label: RatingGroupLabel,
  Root: RatingGroupRoot,
  RootProvider: RatingGroupRootProvider,
} as const;
