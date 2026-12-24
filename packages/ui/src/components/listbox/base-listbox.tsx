'use client';

import {
  Listbox as ArkListbox,
  useListbox,
  useListboxContext,
  useListboxItemContext,
} from '@ark-ui/react/listbox';

export const BaseListboxRoot = ArkListbox.Root;
export const BaseListboxRootProvider = ArkListbox.RootProvider;
export const BaseListboxLabel = ArkListbox.Label;
export const BaseListboxInput = ArkListbox.Input;
export const BaseListboxContent = ArkListbox.Content;
export const BaseListboxValueText = ArkListbox.ValueText;
export const BaseListboxItemGroup = ArkListbox.ItemGroup;
export const BaseListboxItemGroupLabel = ArkListbox.ItemGroupLabel;
export const BaseListboxItem = ArkListbox.Item;
export const BaseListboxItemText = ArkListbox.ItemText;
export const BaseListboxItemIndicator = ArkListbox.ItemIndicator;
export const BaseListboxEmpty = ArkListbox.Empty;
export const BaseListboxContext = ArkListbox.Context;
export const BaseListboxItemContext = ArkListbox.ItemContext;

export { useListbox, useListboxContext, useListboxItemContext };
