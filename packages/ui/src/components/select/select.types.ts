import type {
  CollectionItem,
  SelectClearTriggerProps as ArkSelectClearTriggerProps,
  SelectContentProps as ArkSelectContentProps,
  SelectContextProps as ArkSelectContextProps,
  SelectControlProps as ArkSelectControlProps,
  SelectHiddenSelectProps as ArkSelectHiddenSelectProps,
  SelectIndicatorProps as ArkSelectIndicatorProps,
  SelectItemContextProps as ArkSelectItemContextProps,
  SelectItemGroupLabelProps as ArkSelectItemGroupLabelProps,
  SelectItemGroupProps as ArkSelectItemGroupProps,
  SelectItemIndicatorProps as ArkSelectItemIndicatorProps,
  SelectItemProps as ArkSelectItemProps,
  SelectItemTextProps as ArkSelectItemTextProps,
  SelectLabelProps as ArkSelectLabelProps,
  SelectListProps as ArkSelectListProps,
  SelectPositionerProps as ArkSelectPositionerProps,
  SelectRootProps as ArkSelectRootProps,
  SelectRootProviderProps as ArkSelectRootProviderProps,
  SelectTriggerProps as ArkSelectTriggerProps,
  SelectValueTextProps as ArkSelectValueTextProps,
} from '@ark-ui/react/select';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren, ReactElement, RefAttributes } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { SelectVariants } from './select.recipe';

export type SelectRootProps<T extends CollectionItem = CollectionItem> = StyledPrimitiveProps<
  ArkSelectRootProps<T>,
  SelectVariants
>;
export type SelectRootProviderProps<T extends CollectionItem = CollectionItem> =
  StyledPrimitiveProps<ArkSelectRootProviderProps<T>, SelectVariants>;
export type SelectLabelProps = StyledPrimitiveProps<ArkSelectLabelProps>;
export type SelectControlProps = StyledPrimitiveProps<ArkSelectControlProps>;
export type SelectTriggerProps = StyledPrimitiveProps<ArkSelectTriggerProps>;
export type SelectValueTextProps = StyledPrimitiveProps<ArkSelectValueTextProps>;
export type SelectIndicatorProps = StyledPrimitiveProps<ArkSelectIndicatorProps>;
export type SelectClearTriggerProps = StyledPrimitiveProps<ArkSelectClearTriggerProps>;
export type SelectPositionerProps = StyledPrimitiveProps<ArkSelectPositionerProps>;
export type SelectContentProps = StyledPrimitiveProps<ArkSelectContentProps>;
export type SelectListProps = StyledPrimitiveProps<ArkSelectListProps>;
export type SelectItemGroupProps = StyledPrimitiveProps<ArkSelectItemGroupProps>;
export type SelectItemGroupLabelProps = StyledPrimitiveProps<ArkSelectItemGroupLabelProps>;
export type SelectItemProps = StyledPrimitiveProps<ArkSelectItemProps>;
export type SelectItemTextProps = StyledPrimitiveProps<ArkSelectItemTextProps>;
export type SelectItemIndicatorProps = StyledPrimitiveProps<ArkSelectItemIndicatorProps>;
export type SelectHiddenSelectProps = StyledPrimitiveProps<ArkSelectHiddenSelectProps>;
export type SelectPortalProps = PropsWithChildren<ArkPortalProps>;
export type SelectContextProps<T extends CollectionItem = CollectionItem> =
  ArkSelectContextProps<T>;
export type SelectItemContextProps = ArkSelectItemContextProps;

export interface SelectRootComponent {
  <T extends CollectionItem>(
    props: SelectRootProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}

export interface SelectRootProviderComponent {
  <T extends CollectionItem>(
    props: SelectRootProviderProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}
