'use client';

import {
  FileUpload as ArkFileUpload,
  useFileUpload,
  useFileUploadContext,
} from '@ark-ui/react/file-upload';

export const BaseFileUploadRoot = ArkFileUpload.Root;
export const BaseFileUploadRootProvider = ArkFileUpload.RootProvider;
export const BaseFileUploadLabel = ArkFileUpload.Label;
export const BaseFileUploadDropzone = ArkFileUpload.Dropzone;
export const BaseFileUploadTrigger = ArkFileUpload.Trigger;
export const BaseFileUploadHiddenInput = ArkFileUpload.HiddenInput;
export const BaseFileUploadItemGroup = ArkFileUpload.ItemGroup;
export const BaseFileUploadItem = ArkFileUpload.Item;
export const BaseFileUploadItemPreview = ArkFileUpload.ItemPreview;
export const BaseFileUploadItemPreviewImage = ArkFileUpload.ItemPreviewImage;
export const BaseFileUploadItemName = ArkFileUpload.ItemName;
export const BaseFileUploadItemSizeText = ArkFileUpload.ItemSizeText;
export const BaseFileUploadItemDeleteTrigger = ArkFileUpload.ItemDeleteTrigger;
export const BaseFileUploadClearTrigger = ArkFileUpload.ClearTrigger;
export const BaseFileUploadContext = ArkFileUpload.Context;

export { useFileUpload, useFileUploadContext };
