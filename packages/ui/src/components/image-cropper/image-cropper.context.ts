'use client';

import { createComponentStyleContext } from '../../internal';
import { imageCropperRecipe } from './image-cropper.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof imageCropperRecipe>>({
  componentName: 'ImageCropper',
});

export const ImageCropperStyleProvider = styleContext.Provider;
export const useImageCropperStyles = styleContext.useStyles;
