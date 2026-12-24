import type * as ArkImageCropper from '@ark-ui/react/image-cropper';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { ImageCropperVariants } from './image-cropper.recipe';

export type ImageCropperRootProps = RecipeProps<
  ArkImageCropper.ImageCropperRootProps,
  ImageCropperVariants
>;
export type ImageCropperRootProviderProps = RecipeProps<
  ArkImageCropper.ImageCropperRootProviderProps,
  ImageCropperVariants
>;
export type ImageCropperViewportProps =
  StyledPrimitiveProps<ArkImageCropper.ImageCropperViewportProps>;
export type ImageCropperImageProps = StyledPrimitiveProps<ArkImageCropper.ImageCropperImageProps>;
export type ImageCropperGridProps = StyledPrimitiveProps<ArkImageCropper.ImageCropperGridProps>;
export type ImageCropperSelectionProps =
  StyledPrimitiveProps<ArkImageCropper.ImageCropperSelectionProps>;
export type ImageCropperHandleProps = StyledPrimitiveProps<ArkImageCropper.ImageCropperHandleProps>;
export type ImageCropperContextProps = ArkImageCropper.ImageCropperContextProps;
