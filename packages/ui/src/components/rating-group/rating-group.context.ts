'use client';

import { createComponentStyleContext } from '../../internal';
import { ratingGroupRecipe } from './rating-group.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof ratingGroupRecipe>>({
  componentName: 'RatingGroup',
});

export const RatingGroupStyleProvider = styleContext.Provider;
export const useRatingGroupStyles = styleContext.useStyles;
