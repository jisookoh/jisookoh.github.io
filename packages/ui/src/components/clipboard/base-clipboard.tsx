'use client';

import {
  Clipboard as ArkClipboard,
  useClipboard,
  useClipboardContext,
} from '@ark-ui/react/clipboard';

export const BaseClipboardRoot = ArkClipboard.Root;
export const BaseClipboardRootProvider = ArkClipboard.RootProvider;
export const BaseClipboardLabel = ArkClipboard.Label;
export const BaseClipboardControl = ArkClipboard.Control;
export const BaseClipboardInput = ArkClipboard.Input;
export const BaseClipboardTrigger = ArkClipboard.Trigger;
export const BaseClipboardIndicator = ArkClipboard.Indicator;
export const BaseClipboardValueText = ArkClipboard.ValueText;
export const BaseClipboardContext = ArkClipboard.Context;

export { useClipboard, useClipboardContext };
