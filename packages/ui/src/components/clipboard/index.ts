'use client';

export {
  Clipboard,
  ClipboardContext,
  ClipboardControl,
  ClipboardIndicator,
  ClipboardInput,
  ClipboardLabel,
  ClipboardRoot,
  ClipboardRootProvider,
  ClipboardTrigger,
  ClipboardValueText,
} from './clipboard';
export { useClipboard, useClipboardContext } from './base-clipboard';
export { clipboardRecipe } from './clipboard.recipe';
export type { ClipboardVariants } from './clipboard.recipe';
export type {
  ClipboardContextProps,
  ClipboardControlProps,
  ClipboardIndicatorProps,
  ClipboardInputProps,
  ClipboardLabelProps,
  ClipboardRootProps,
  ClipboardRootProviderProps,
  ClipboardTriggerProps,
  ClipboardValueTextProps,
} from './clipboard.types';
export type {
  ClipboardCopyStatusDetails,
  UseClipboardContext,
  UseClipboardProps,
  UseClipboardReturn,
} from '@ark-ui/react/clipboard';
