'use client';

import {
  Combobox as ArkCombobox,
  useCombobox,
  useComboboxContext,
  useComboboxItemContext,
} from '@ark-ui/react/combobox';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseComboboxRoot = ArkCombobox.Root;
export const BaseComboboxRootProvider = ArkCombobox.RootProvider;
export const BaseComboboxLabel = ArkCombobox.Label;
export const BaseComboboxControl = ArkCombobox.Control;
export const BaseComboboxInput = ArkCombobox.Input;
export const BaseComboboxTrigger = ArkCombobox.Trigger;
export const BaseComboboxClearTrigger = ArkCombobox.ClearTrigger;
export const BaseComboboxPositioner = ArkCombobox.Positioner;
export const BaseComboboxContent = ArkCombobox.Content;
export const BaseComboboxList = ArkCombobox.List;
export const BaseComboboxItemGroup = ArkCombobox.ItemGroup;
export const BaseComboboxItemGroupLabel = ArkCombobox.ItemGroupLabel;
export const BaseComboboxItem = ArkCombobox.Item;
export const BaseComboboxItemText = ArkCombobox.ItemText;
export const BaseComboboxItemIndicator = ArkCombobox.ItemIndicator;
export const BaseComboboxEmpty = ArkCombobox.Empty;
export const BaseComboboxContext = ArkCombobox.Context;
export const BaseComboboxItemContext = ArkCombobox.ItemContext;
export const BaseComboboxPortal = ArkPortal;

export { useCombobox, useComboboxContext, useComboboxItemContext };
