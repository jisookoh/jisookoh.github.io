import type {
  ClipboardContextProps as ArkClipboardContextProps,
  ClipboardControlProps as ArkClipboardControlProps,
  ClipboardIndicatorProps as ArkClipboardIndicatorProps,
  ClipboardInputProps as ArkClipboardInputProps,
  ClipboardLabelProps as ArkClipboardLabelProps,
  ClipboardRootProps as ArkClipboardRootProps,
  ClipboardRootProviderProps as ArkClipboardRootProviderProps,
  ClipboardTriggerProps as ArkClipboardTriggerProps,
  ClipboardValueTextProps as ArkClipboardValueTextProps,
} from '@ark-ui/react/clipboard';

import type { StyledPrimitiveProps } from '../../internal';
import type { ClipboardVariants } from './clipboard.recipe';

export type ClipboardRootProps = StyledPrimitiveProps<ArkClipboardRootProps, ClipboardVariants>;
export type ClipboardRootProviderProps = StyledPrimitiveProps<
  ArkClipboardRootProviderProps,
  ClipboardVariants
>;
export type ClipboardLabelProps = StyledPrimitiveProps<ArkClipboardLabelProps>;
export type ClipboardControlProps = StyledPrimitiveProps<ArkClipboardControlProps>;
export type ClipboardInputProps = StyledPrimitiveProps<ArkClipboardInputProps>;
export type ClipboardTriggerProps = StyledPrimitiveProps<ArkClipboardTriggerProps>;
export type ClipboardIndicatorProps = StyledPrimitiveProps<ArkClipboardIndicatorProps>;
export type ClipboardValueTextProps = StyledPrimitiveProps<ArkClipboardValueTextProps>;
export type ClipboardContextProps = ArkClipboardContextProps;
