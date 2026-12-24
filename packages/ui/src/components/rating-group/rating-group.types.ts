import type {
  RatingGroupContextProps as ArkRatingGroupContextProps,
  RatingGroupControlProps as ArkRatingGroupControlProps,
  RatingGroupHiddenInputProps as ArkRatingGroupHiddenInputProps,
  RatingGroupItemContextProps as ArkRatingGroupItemContextProps,
  RatingGroupItemProps as ArkRatingGroupItemProps,
  RatingGroupLabelProps as ArkRatingGroupLabelProps,
  RatingGroupRootProps as ArkRatingGroupRootProps,
  RatingGroupRootProviderProps as ArkRatingGroupRootProviderProps,
} from '@ark-ui/react/rating-group';

import type { StyledPrimitiveProps } from '../../internal';
import type { RatingGroupVariants } from './rating-group.recipe';

export type RatingGroupRootProps = StyledPrimitiveProps<
  ArkRatingGroupRootProps,
  RatingGroupVariants
>;
export type RatingGroupRootProviderProps = StyledPrimitiveProps<
  ArkRatingGroupRootProviderProps,
  RatingGroupVariants
>;
export type RatingGroupLabelProps = StyledPrimitiveProps<ArkRatingGroupLabelProps>;
export type RatingGroupControlProps = StyledPrimitiveProps<ArkRatingGroupControlProps>;
export type RatingGroupItemProps = StyledPrimitiveProps<ArkRatingGroupItemProps>;
export type RatingGroupHiddenInputProps = StyledPrimitiveProps<ArkRatingGroupHiddenInputProps>;
export type RatingGroupContextProps = ArkRatingGroupContextProps;
export type RatingGroupItemContextProps = ArkRatingGroupItemContextProps;
