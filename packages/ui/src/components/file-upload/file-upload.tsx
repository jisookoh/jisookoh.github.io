'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseFileUploadClearTrigger,
  BaseFileUploadContext,
  BaseFileUploadDropzone,
  BaseFileUploadHiddenInput,
  BaseFileUploadItem,
  BaseFileUploadItemDeleteTrigger,
  BaseFileUploadItemGroup,
  BaseFileUploadItemName,
  BaseFileUploadItemPreview,
  BaseFileUploadItemPreviewImage,
  BaseFileUploadItemSizeText,
  BaseFileUploadLabel,
  BaseFileUploadRoot,
  BaseFileUploadRootProvider,
  BaseFileUploadTrigger,
} from './base-file-upload';
import { FileUploadStyleProvider, useFileUploadStyles } from './file-upload.context';
import { fileUploadRecipe } from './file-upload.recipe';
import type {
  FileUploadClearTriggerProps,
  FileUploadDropzoneProps,
  FileUploadHiddenInputProps,
  FileUploadItemDeleteTriggerProps,
  FileUploadItemGroupProps,
  FileUploadItemNameProps,
  FileUploadItemPreviewImageProps,
  FileUploadItemPreviewProps,
  FileUploadItemProps,
  FileUploadItemSizeTextProps,
  FileUploadLabelProps,
  FileUploadRootProps,
  FileUploadRootProviderProps,
  FileUploadTriggerProps,
} from './file-upload.types';

export const FileUploadRoot = forwardRef<HTMLDivElement, FileUploadRootProps>(
  function FileUploadRoot({ className, readOnly, size, variant, ...props }, ref) {
    const styles = fileUploadRecipe({ size, variant });
    return (
      <FileUploadStyleProvider value={styles}>
        <BaseFileUploadRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
          data-readonly={readOnly ? '' : undefined}
          readOnly={readOnly}
        />
      </FileUploadStyleProvider>
    );
  },
);
FileUploadRoot.displayName = 'FileUpload.Root';

export const FileUploadRootProvider = forwardRef<HTMLDivElement, FileUploadRootProviderProps>(
  function FileUploadRootProvider({ className, size, variant, ...props }, ref) {
    const styles = fileUploadRecipe({ size, variant });
    return (
      <FileUploadStyleProvider value={styles}>
        <BaseFileUploadRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </FileUploadStyleProvider>
    );
  },
);
FileUploadRootProvider.displayName = 'FileUpload.RootProvider';

export const FileUploadLabel = forwardRef<HTMLLabelElement, FileUploadLabelProps>(
  function FileUploadLabel({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.label, className)}
      />
    );
  },
);
FileUploadLabel.displayName = 'FileUpload.Label';

export const FileUploadDropzone = forwardRef<HTMLDivElement, FileUploadDropzoneProps>(
  function FileUploadDropzone({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadDropzone
        {...props}
        ref={ref}
        className={mergeClassNames(styles.dropzone, className)}
      />
    );
  },
);
FileUploadDropzone.displayName = 'FileUpload.Dropzone';

export const FileUploadTrigger = forwardRef<HTMLButtonElement, FileUploadTriggerProps>(
  function FileUploadTrigger({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
FileUploadTrigger.displayName = 'FileUpload.Trigger';

export const FileUploadHiddenInput = forwardRef<HTMLInputElement, FileUploadHiddenInputProps>(
  function FileUploadHiddenInput({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.hiddenInput, className)}
      />
    );
  },
);
FileUploadHiddenInput.displayName = 'FileUpload.HiddenInput';

export const FileUploadItemGroup = forwardRef<HTMLUListElement, FileUploadItemGroupProps>(
  function FileUploadItemGroup({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadItemGroup
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroup, className)}
      />
    );
  },
);
FileUploadItemGroup.displayName = 'FileUpload.ItemGroup';

export const FileUploadItem = forwardRef<HTMLLIElement, FileUploadItemProps>(
  function FileUploadItem({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadItem
        {...props}
        ref={ref}
        className={mergeClassNames(styles.item, className)}
      />
    );
  },
);
FileUploadItem.displayName = 'FileUpload.Item';

export const FileUploadItemPreview = forwardRef<HTMLImageElement, FileUploadItemPreviewProps>(
  function FileUploadItemPreview({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadItemPreview
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemPreview, className)}
      />
    );
  },
);
FileUploadItemPreview.displayName = 'FileUpload.ItemPreview';

export const FileUploadItemPreviewImage = forwardRef<
  HTMLImageElement,
  FileUploadItemPreviewImageProps
>(function FileUploadItemPreviewImage({ className, ...props }, ref) {
  const styles = useFileUploadStyles();
  return (
    <BaseFileUploadItemPreviewImage
      {...props}
      ref={ref}
      className={mergeClassNames(styles.itemPreviewImage, className)}
    />
  );
});
FileUploadItemPreviewImage.displayName = 'FileUpload.ItemPreviewImage';

export const FileUploadItemName = forwardRef<HTMLDivElement, FileUploadItemNameProps>(
  function FileUploadItemName({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadItemName
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemName, className)}
      />
    );
  },
);
FileUploadItemName.displayName = 'FileUpload.ItemName';

export const FileUploadItemSizeText = forwardRef<HTMLDivElement, FileUploadItemSizeTextProps>(
  function FileUploadItemSizeText({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadItemSizeText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemSizeText, className)}
      />
    );
  },
);
FileUploadItemSizeText.displayName = 'FileUpload.ItemSizeText';

export const FileUploadItemDeleteTrigger = forwardRef<
  HTMLButtonElement,
  FileUploadItemDeleteTriggerProps
>(function FileUploadItemDeleteTrigger({ className, ...props }, ref) {
  const styles = useFileUploadStyles();
  return (
    <BaseFileUploadItemDeleteTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(styles.itemDeleteTrigger, className)}
    />
  );
});
FileUploadItemDeleteTrigger.displayName = 'FileUpload.ItemDeleteTrigger';

export const FileUploadClearTrigger = forwardRef<HTMLButtonElement, FileUploadClearTriggerProps>(
  function FileUploadClearTrigger({ className, ...props }, ref) {
    const styles = useFileUploadStyles();
    return (
      <BaseFileUploadClearTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.clearTrigger, className)}
      />
    );
  },
);
FileUploadClearTrigger.displayName = 'FileUpload.ClearTrigger';

export const FileUploadContext = BaseFileUploadContext;

export const FileUpload = {
  ClearTrigger: FileUploadClearTrigger,
  Context: FileUploadContext,
  Dropzone: FileUploadDropzone,
  HiddenInput: FileUploadHiddenInput,
  Item: FileUploadItem,
  ItemDeleteTrigger: FileUploadItemDeleteTrigger,
  ItemGroup: FileUploadItemGroup,
  ItemName: FileUploadItemName,
  ItemPreview: FileUploadItemPreview,
  ItemPreviewImage: FileUploadItemPreviewImage,
  ItemSizeText: FileUploadItemSizeText,
  Label: FileUploadLabel,
  Root: FileUploadRoot,
  RootProvider: FileUploadRootProvider,
  Trigger: FileUploadTrigger,
} as const;
