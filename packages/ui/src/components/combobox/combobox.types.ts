import type {
  CollectionItem,
  ComboboxClearTriggerProps as ArkComboboxClearTriggerProps,
  ComboboxContentProps as ArkComboboxContentProps,
  ComboboxContextProps as ArkComboboxContextProps,
  ComboboxControlProps as ArkComboboxControlProps,
  ComboboxEmptyProps as ArkComboboxEmptyProps,
  ComboboxInputProps as ArkComboboxInputProps,
  ComboboxItemContextProps as ArkComboboxItemContextProps,
  ComboboxItemGroupLabelProps as ArkComboboxItemGroupLabelProps,
  ComboboxItemGroupProps as ArkComboboxItemGroupProps,
  ComboboxItemIndicatorProps as ArkComboboxItemIndicatorProps,
  ComboboxItemProps as ArkComboboxItemProps,
  ComboboxItemTextProps as ArkComboboxItemTextProps,
  ComboboxLabelProps as ArkComboboxLabelProps,
  ComboboxListProps as ArkComboboxListProps,
  ComboboxPositionerProps as ArkComboboxPositionerProps,
  ComboboxRootProps as ArkComboboxRootProps,
  ComboboxRootProviderProps as ArkComboboxRootProviderProps,
  ComboboxTriggerProps as ArkComboboxTriggerProps,
} from '@ark-ui/react/combobox';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren, ReactElement, RefAttributes } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { ComboboxVariants } from './combobox.recipe';

export type ComboboxRootProps<T extends CollectionItem = CollectionItem> = StyledPrimitiveProps<
  ArkComboboxRootProps<T>,
  ComboboxVariants
>;
export type ComboboxRootProviderProps<T extends CollectionItem = CollectionItem> =
  StyledPrimitiveProps<ArkComboboxRootProviderProps<T>, ComboboxVariants>;
export type ComboboxLabelProps = StyledPrimitiveProps<ArkComboboxLabelProps>;
export type ComboboxControlProps = StyledPrimitiveProps<ArkComboboxControlProps>;
export type ComboboxInputProps = StyledPrimitiveProps<ArkComboboxInputProps>;
export type ComboboxTriggerProps = StyledPrimitiveProps<ArkComboboxTriggerProps>;
export type ComboboxClearTriggerProps = StyledPrimitiveProps<ArkComboboxClearTriggerProps>;
export type ComboboxPositionerProps = StyledPrimitiveProps<ArkComboboxPositionerProps>;
export type ComboboxContentProps = StyledPrimitiveProps<ArkComboboxContentProps>;
export type ComboboxListProps = StyledPrimitiveProps<ArkComboboxListProps>;
export type ComboboxItemGroupProps = StyledPrimitiveProps<ArkComboboxItemGroupProps>;
export type ComboboxItemGroupLabelProps = StyledPrimitiveProps<ArkComboboxItemGroupLabelProps>;
export type ComboboxItemProps = StyledPrimitiveProps<ArkComboboxItemProps>;
export type ComboboxItemTextProps = StyledPrimitiveProps<ArkComboboxItemTextProps>;
export type ComboboxItemIndicatorProps = StyledPrimitiveProps<ArkComboboxItemIndicatorProps>;
export type ComboboxEmptyProps = StyledPrimitiveProps<ArkComboboxEmptyProps>;
export type ComboboxPortalProps = PropsWithChildren<ArkPortalProps>;
export type ComboboxContextProps<T extends CollectionItem = CollectionItem> =
  ArkComboboxContextProps<T>;
export type ComboboxItemContextProps = ArkComboboxItemContextProps;

export interface ComboboxRootComponent {
  <T extends CollectionItem>(
    props: ComboboxRootProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}

export interface ComboboxRootProviderComponent {
  <T extends CollectionItem>(
    props: ComboboxRootProviderProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}
