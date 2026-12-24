'use client';
import { createStyledPart } from '../../internal';
import * as B from './base-menu';
import { MenuStyleProvider, useMenuStyles } from './menu.context';
import { menuRecipe } from './menu.recipe';
import type * as T from './menu.types';
export function MenuRoot({ size, variant, ...props }: T.MenuRootProps) {
  return (
    <MenuStyleProvider value={menuRecipe({ size, variant })}>
      <B.BaseMenuRoot {...props} />
    </MenuStyleProvider>
  );
}
MenuRoot.displayName = 'Menu.Root';
export function MenuRootProvider({ size, variant, ...props }: T.MenuRootProviderProps) {
  return (
    <MenuStyleProvider value={menuRecipe({ size, variant })}>
      <B.BaseMenuRootProvider {...props} />
    </MenuStyleProvider>
  );
}
MenuRootProvider.displayName = 'Menu.RootProvider';
export const MenuTrigger = createStyledPart<HTMLButtonElement, T.MenuTriggerProps, 'trigger'>(
  B.BaseMenuTrigger,
  useMenuStyles,
  'trigger',
  'Menu.Trigger',
);
export const MenuContextTrigger = createStyledPart<
  HTMLButtonElement,
  T.MenuContextTriggerProps,
  'contextTrigger'
>(B.BaseMenuContextTrigger, useMenuStyles, 'contextTrigger', 'Menu.ContextTrigger');
export const MenuIndicator = createStyledPart<HTMLDivElement, T.MenuIndicatorProps, 'indicator'>(
  B.BaseMenuIndicator,
  useMenuStyles,
  'indicator',
  'Menu.Indicator',
);
export const MenuPositioner = createStyledPart<HTMLDivElement, T.MenuPositionerProps, 'positioner'>(
  B.BaseMenuPositioner,
  useMenuStyles,
  'positioner',
  'Menu.Positioner',
);
export const MenuContent = createStyledPart<HTMLDivElement, T.MenuContentProps, 'content'>(
  B.BaseMenuContent,
  useMenuStyles,
  'content',
  'Menu.Content',
);
export const MenuArrow = createStyledPart<HTMLDivElement, T.MenuArrowProps, 'arrow'>(
  B.BaseMenuArrow,
  useMenuStyles,
  'arrow',
  'Menu.Arrow',
);
export const MenuArrowTip = createStyledPart<HTMLDivElement, T.MenuArrowTipProps, 'arrowTip'>(
  B.BaseMenuArrowTip,
  useMenuStyles,
  'arrowTip',
  'Menu.ArrowTip',
);
export const MenuItem = createStyledPart<HTMLDivElement, T.MenuItemProps, 'item'>(
  B.BaseMenuItem,
  useMenuStyles,
  'item',
  'Menu.Item',
);
export const MenuItemText = createStyledPart<HTMLDivElement, T.MenuItemTextProps, 'itemText'>(
  B.BaseMenuItemText,
  useMenuStyles,
  'itemText',
  'Menu.ItemText',
);
export const MenuItemIndicator = createStyledPart<
  HTMLDivElement,
  T.MenuItemIndicatorProps,
  'itemIndicator'
>(B.BaseMenuItemIndicator, useMenuStyles, 'itemIndicator', 'Menu.ItemIndicator');
export const MenuItemGroup = createStyledPart<HTMLDivElement, T.MenuItemGroupProps, 'itemGroup'>(
  B.BaseMenuItemGroup,
  useMenuStyles,
  'itemGroup',
  'Menu.ItemGroup',
);
export const MenuItemGroupLabel = createStyledPart<
  HTMLDivElement,
  T.MenuItemGroupLabelProps,
  'itemGroupLabel'
>(B.BaseMenuItemGroupLabel, useMenuStyles, 'itemGroupLabel', 'Menu.ItemGroupLabel');
export const MenuCheckboxItem = createStyledPart<
  HTMLDivElement,
  T.MenuCheckboxItemProps,
  'checkboxItem'
>(B.BaseMenuCheckboxItem, useMenuStyles, 'checkboxItem', 'Menu.CheckboxItem');
export const MenuRadioItemGroup = createStyledPart<
  HTMLDivElement,
  T.MenuRadioItemGroupProps,
  'radioItemGroup'
>(B.BaseMenuRadioItemGroup, useMenuStyles, 'radioItemGroup', 'Menu.RadioItemGroup');
export const MenuRadioItem = createStyledPart<HTMLDivElement, T.MenuRadioItemProps, 'radioItem'>(
  B.BaseMenuRadioItem,
  useMenuStyles,
  'radioItem',
  'Menu.RadioItem',
);
export const MenuSeparator = createStyledPart<HTMLHRElement, T.MenuSeparatorProps, 'separator'>(
  B.BaseMenuSeparator,
  useMenuStyles,
  'separator',
  'Menu.Separator',
);
export const MenuTriggerItem = createStyledPart<
  HTMLDivElement,
  T.MenuTriggerItemProps,
  'triggerItem'
>(B.BaseMenuTriggerItem, useMenuStyles, 'triggerItem', 'Menu.TriggerItem');
export function MenuPortal(props: T.MenuPortalProps) {
  return <B.BaseMenuPortal {...props} />;
}
MenuPortal.displayName = 'Menu.Portal';
export const MenuContext = B.BaseMenuContext;
export const MenuItemContext = B.BaseMenuItemContext;
export const Menu = {
  Arrow: MenuArrow,
  ArrowTip: MenuArrowTip,
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
  Context: MenuContext,
  ContextTrigger: MenuContextTrigger,
  Indicator: MenuIndicator,
  Item: MenuItem,
  ItemContext: MenuItemContext,
  ItemGroup: MenuItemGroup,
  ItemGroupLabel: MenuItemGroupLabel,
  ItemIndicator: MenuItemIndicator,
  ItemText: MenuItemText,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  RadioItem: MenuRadioItem,
  RadioItemGroup: MenuRadioItemGroup,
  Root: MenuRoot,
  RootProvider: MenuRootProvider,
  Separator: MenuSeparator,
  Trigger: MenuTrigger,
  TriggerItem: MenuTriggerItem,
} as const;
