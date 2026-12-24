'use client';

import { createComponentStyleContext } from '../../internal';
import { paginationRecipe } from './pagination.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof paginationRecipe>>({
  componentName: 'Pagination',
});

export const PaginationStyleProvider = styleContext.Provider;
export const usePaginationStyles = styleContext.useStyles;
