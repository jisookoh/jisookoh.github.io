'use client';

import { Portal as ArkPortal } from '../../internal/portal';
import {
  Select as ArkSelect,
  useSelect,
  useSelectContext,
  useSelectItemContext,
} from '@ark-ui/react/select';

export const BaseSelectRoot = ArkSelect.Root;
export const BaseSelectRootProvider = ArkSelect.RootProvider;
export const BaseSelectLabel = ArkSelect.Label;
export const BaseSelectControl = ArkSelect.Control;
export const BaseSelectTrigger = ArkSelect.Trigger;
export const BaseSelectValueText = ArkSelect.ValueText;
export const BaseSelectIndicator = ArkSelect.Indicator;
export const BaseSelectClearTrigger = ArkSelect.ClearTrigger;
export const BaseSelectPositioner = ArkSelect.Positioner;
export const BaseSelectContent = ArkSelect.Content;
export const BaseSelectList = ArkSelect.List;
export const BaseSelectItemGroup = ArkSelect.ItemGroup;
export const BaseSelectItemGroupLabel = ArkSelect.ItemGroupLabel;
export const BaseSelectItem = ArkSelect.Item;
export const BaseSelectItemText = ArkSelect.ItemText;
export const BaseSelectItemIndicator = ArkSelect.ItemIndicator;
export const BaseSelectHiddenSelect = ArkSelect.HiddenSelect;
export const BaseSelectContext = ArkSelect.Context;
export const BaseSelectItemContext = ArkSelect.ItemContext;
export const BaseSelectPortal = ArkPortal;

export { useSelect, useSelectContext, useSelectItemContext };
