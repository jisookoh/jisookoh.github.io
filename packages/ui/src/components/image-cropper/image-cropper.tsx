'use client';

import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

import { createStyledPart, mergeClassNames } from '../../internal';
import * as Base from './base-image-cropper';
import { ImageCropperStyleProvider, useImageCropperStyles } from './image-cropper.context';
import { imageCropperRecipe } from './image-cropper.recipe';
import type * as Types from './image-cropper.types';

export const ImageCropperRoot = forwardRef<HTMLDivElement, Types.ImageCropperRootProps>(
  function ImageCropperRoot({ className, size, variant, ...props }, ref) {
    const styles = imageCropperRecipe({ size, variant });
    return (
      <ImageCropperStyleProvider value={styles}>
        <Base.BaseImageCropperRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </ImageCropperStyleProvider>
    );
  },
);
ImageCropperRoot.displayName = 'ImageCropper.Root';

export const ImageCropperRootProvider = forwardRef<
  HTMLDivElement,
  Types.ImageCropperRootProviderProps
>(function ImageCropperRootProvider({ className, size, variant, ...props }, ref) {
  const styles = imageCropperRecipe({ size, variant });
  return (
    <ImageCropperStyleProvider value={styles}>
      <Base.BaseImageCropperRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </ImageCropperStyleProvider>
  );
});
ImageCropperRootProvider.displayName = 'ImageCropper.RootProvider';

function styledPart<
  TElement extends HTMLElement,
  TProps extends { className?: string | undefined },
  TSlot extends keyof ReturnType<typeof imageCropperRecipe>,
>(
  component: ForwardRefExoticComponent<TProps & RefAttributes<TElement>>,
  slot: TSlot,
  displayName: string,
) {
  return createStyledPart(
    component,
    useImageCropperStyles as () => Record<TSlot, string>,
    slot,
    displayName,
  );
}

export const ImageCropperViewport = styledPart(
  Base.BaseImageCropperViewport,
  'viewport',
  'ImageCropper.Viewport',
);
export const ImageCropperImage = styledPart(
  Base.BaseImageCropperImage,
  'image',
  'ImageCropper.Image',
);
export const ImageCropperGrid = styledPart(Base.BaseImageCropperGrid, 'grid', 'ImageCropper.Grid');
export const ImageCropperSelection = styledPart(
  Base.BaseImageCropperSelection,
  'selection',
  'ImageCropper.Selection',
);
export const ImageCropperHandle = styledPart(
  Base.BaseImageCropperHandle,
  'handle',
  'ImageCropper.Handle',
);
export const ImageCropperContext = Base.BaseImageCropperContext;

export const ImageCropper = {
  handles: Base.imageCropperHandles,
  Context: ImageCropperContext,
  Grid: ImageCropperGrid,
  Handle: ImageCropperHandle,
  Image: ImageCropperImage,
  Root: ImageCropperRoot,
  RootProvider: ImageCropperRootProvider,
  Selection: ImageCropperSelection,
  Viewport: ImageCropperViewport,
} as const;
