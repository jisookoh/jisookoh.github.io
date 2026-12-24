import type {
  FileUploadClearTriggerProps as ArkFileUploadClearTriggerProps,
  FileUploadContextProps as ArkFileUploadContextProps,
  FileUploadDropzoneProps as ArkFileUploadDropzoneProps,
  FileUploadHiddenInputProps as ArkFileUploadHiddenInputProps,
  FileUploadItemDeleteTriggerProps as ArkFileUploadItemDeleteTriggerProps,
  FileUploadItemGroupProps as ArkFileUploadItemGroupProps,
  FileUploadItemNameProps as ArkFileUploadItemNameProps,
  FileUploadItemPreviewImageProps as ArkFileUploadItemPreviewImageProps,
  FileUploadItemPreviewProps as ArkFileUploadItemPreviewProps,
  FileUploadItemProps as ArkFileUploadItemProps,
  FileUploadItemSizeTextProps as ArkFileUploadItemSizeTextProps,
  FileUploadLabelProps as ArkFileUploadLabelProps,
  FileUploadRootProps as ArkFileUploadRootProps,
  FileUploadRootProviderProps as ArkFileUploadRootProviderProps,
  FileUploadTriggerProps as ArkFileUploadTriggerProps,
} from '@ark-ui/react/file-upload';

import type { StyledPrimitiveProps } from '../../internal';
import type { FileUploadVariants } from './file-upload.recipe';

export type FileUploadRootProps = StyledPrimitiveProps<ArkFileUploadRootProps, FileUploadVariants>;
export type FileUploadRootProviderProps = StyledPrimitiveProps<
  ArkFileUploadRootProviderProps,
  FileUploadVariants
>;
export type FileUploadLabelProps = StyledPrimitiveProps<ArkFileUploadLabelProps>;
export type FileUploadDropzoneProps = StyledPrimitiveProps<ArkFileUploadDropzoneProps>;
export type FileUploadTriggerProps = StyledPrimitiveProps<ArkFileUploadTriggerProps>;
export type FileUploadHiddenInputProps = StyledPrimitiveProps<ArkFileUploadHiddenInputProps>;
export type FileUploadItemGroupProps = StyledPrimitiveProps<ArkFileUploadItemGroupProps>;
export type FileUploadItemProps = StyledPrimitiveProps<ArkFileUploadItemProps>;
export type FileUploadItemPreviewProps = StyledPrimitiveProps<ArkFileUploadItemPreviewProps>;
export type FileUploadItemPreviewImageProps =
  StyledPrimitiveProps<ArkFileUploadItemPreviewImageProps>;
export type FileUploadItemNameProps = StyledPrimitiveProps<ArkFileUploadItemNameProps>;
export type FileUploadItemSizeTextProps = StyledPrimitiveProps<ArkFileUploadItemSizeTextProps>;
export type FileUploadItemDeleteTriggerProps =
  StyledPrimitiveProps<ArkFileUploadItemDeleteTriggerProps>;
export type FileUploadClearTriggerProps = StyledPrimitiveProps<ArkFileUploadClearTriggerProps>;
export type FileUploadContextProps = ArkFileUploadContextProps;
