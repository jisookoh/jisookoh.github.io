'use client';

import { createComponentStyleContext } from '../../internal';
import { fileUploadRecipe } from './file-upload.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof fileUploadRecipe>>({
  componentName: 'FileUpload',
});

export const FileUploadStyleProvider = styleContext.Provider;
export const useFileUploadStyles = styleContext.useStyles;
