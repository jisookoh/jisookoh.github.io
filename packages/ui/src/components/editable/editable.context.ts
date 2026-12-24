'use client';

import { createComponentStyleContext } from '../../internal';
import { editableRecipe } from './editable.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof editableRecipe>>({
  componentName: 'Editable',
});

export const EditableStyleProvider = styleContext.Provider;
export const useEditableStyles = styleContext.useStyles;
