import type {
  MenuArrowProps as AArrow,
  MenuArrowTipProps as AArrowTip,
  MenuCheckboxItemProps as ACheckbox,
  MenuContentProps as AContent,
  MenuContextProps as AContext,
  MenuContextTriggerProps as AContextTrigger,
  MenuIndicatorProps as AIndicator,
  MenuItemProps as AItem,
  MenuItemContextProps as AItemContext,
  MenuItemGroupProps as AItemGroup,
  MenuItemGroupLabelProps as AItemGroupLabel,
  MenuItemIndicatorProps as AItemIndicator,
  MenuItemTextProps as AItemText,
  MenuPositionerProps as APositioner,
  MenuRadioItemProps as ARadioItem,
  MenuRadioItemGroupProps as ARadioGroup,
  MenuRootProps as ARoot,
  MenuRootProviderProps as ARootProvider,
  MenuSeparatorProps as ASeparator,
  MenuTriggerProps as ATrigger,
  MenuTriggerItemProps as ATriggerItem,
} from '@ark-ui/react/menu';
import type { PortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { MenuVariants } from './menu.recipe';
export type MenuRootProps = RecipeProps<ARoot, MenuVariants>;
export type MenuRootProviderProps = RecipeProps<ARootProvider, MenuVariants>;
export type MenuTriggerProps = StyledPrimitiveProps<ATrigger>;
export type MenuContextTriggerProps = StyledPrimitiveProps<AContextTrigger>;
export type MenuIndicatorProps = StyledPrimitiveProps<AIndicator>;
export type MenuPositionerProps = StyledPrimitiveProps<APositioner>;
export type MenuContentProps = StyledPrimitiveProps<AContent>;
export type MenuArrowProps = StyledPrimitiveProps<AArrow>;
export type MenuArrowTipProps = StyledPrimitiveProps<AArrowTip>;
export type MenuItemProps = StyledPrimitiveProps<AItem>;
export type MenuItemTextProps = StyledPrimitiveProps<AItemText>;
export type MenuItemIndicatorProps = StyledPrimitiveProps<AItemIndicator>;
export type MenuItemGroupProps = StyledPrimitiveProps<AItemGroup>;
export type MenuItemGroupLabelProps = StyledPrimitiveProps<AItemGroupLabel>;
export type MenuCheckboxItemProps = StyledPrimitiveProps<ACheckbox>;
export type MenuRadioItemGroupProps = StyledPrimitiveProps<ARadioGroup>;
export type MenuRadioItemProps = StyledPrimitiveProps<ARadioItem>;
export type MenuSeparatorProps = StyledPrimitiveProps<ASeparator>;
export type MenuTriggerItemProps = StyledPrimitiveProps<ATriggerItem>;
export type MenuContextProps = AContext;
export type MenuItemContextProps = AItemContext;
export type MenuPortalProps = PropsWithChildren<PortalProps>;
