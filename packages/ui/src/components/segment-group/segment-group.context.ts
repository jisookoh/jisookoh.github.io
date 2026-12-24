'use client';

import { createComponentStyleContext } from '../../internal';
import { segmentGroupRecipe } from './segment-group.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof segmentGroupRecipe>>({
  componentName: 'SegmentGroup',
});

export const SegmentGroupStyleProvider = styleContext.Provider;
export const useSegmentGroupStyles = styleContext.useStyles;
