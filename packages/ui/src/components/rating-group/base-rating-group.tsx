'use client';

import {
  RatingGroup as ArkRatingGroup,
  useRatingGroup,
  useRatingGroupContext,
  useRatingGroupItemContext,
} from '@ark-ui/react/rating-group';

export const BaseRatingGroupRoot = ArkRatingGroup.Root;
export const BaseRatingGroupRootProvider = ArkRatingGroup.RootProvider;
export const BaseRatingGroupLabel = ArkRatingGroup.Label;
export const BaseRatingGroupControl = ArkRatingGroup.Control;
export const BaseRatingGroupItem = ArkRatingGroup.Item;
export const BaseRatingGroupHiddenInput = ArkRatingGroup.HiddenInput;
export const BaseRatingGroupContext = ArkRatingGroup.Context;
export const BaseRatingGroupItemContext = ArkRatingGroup.ItemContext;

export { useRatingGroup, useRatingGroupContext, useRatingGroupItemContext };
