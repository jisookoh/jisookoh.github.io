'use client';

import { createComponentStyleContext } from '../../internal';
import { tagsInputRecipe } from './tags-input.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof tagsInputRecipe>>({
  componentName: 'TagsInput',
});

export const TagsInputStyleProvider = styleContext.Provider;
export const useTagsInputStyles = styleContext.useStyles;
