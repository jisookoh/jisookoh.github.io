import type {
  CollectionItem,
  ListboxContentProps as ArkListboxContentProps,
  ListboxContextProps as ArkListboxContextProps,
  ListboxEmptyProps as ArkListboxEmptyProps,
  ListboxInputProps as ArkListboxInputProps,
  ListboxItemContextProps as ArkListboxItemContextProps,
  ListboxItemGroupLabelProps as ArkListboxItemGroupLabelProps,
  ListboxItemGroupProps as ArkListboxItemGroupProps,
  ListboxItemIndicatorProps as ArkListboxItemIndicatorProps,
  ListboxItemProps as ArkListboxItemProps,
  ListboxItemTextProps as ArkListboxItemTextProps,
  ListboxLabelProps as ArkListboxLabelProps,
  ListboxRootProps as ArkListboxRootProps,
  ListboxRootProviderProps as ArkListboxRootProviderProps,
  ListboxValueTextProps as ArkListboxValueTextProps,
} from '@ark-ui/react/listbox';
import type { ReactElement, RefAttributes } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { ListboxVariants } from './listbox.recipe';

export type ListboxRootProps<T extends CollectionItem = CollectionItem> = StyledPrimitiveProps<
  ArkListboxRootProps<T>,
  ListboxVariants
>;
export type ListboxRootProviderProps<T extends CollectionItem = CollectionItem> =
  StyledPrimitiveProps<ArkListboxRootProviderProps<T>, ListboxVariants>;
export type ListboxLabelProps = StyledPrimitiveProps<ArkListboxLabelProps>;
export type ListboxInputProps = StyledPrimitiveProps<ArkListboxInputProps>;
export type ListboxContentProps = StyledPrimitiveProps<ArkListboxContentProps>;
export type ListboxValueTextProps = StyledPrimitiveProps<ArkListboxValueTextProps>;
export type ListboxItemGroupProps = StyledPrimitiveProps<ArkListboxItemGroupProps>;
export type ListboxItemGroupLabelProps = StyledPrimitiveProps<ArkListboxItemGroupLabelProps>;
export type ListboxItemProps = StyledPrimitiveProps<ArkListboxItemProps>;
export type ListboxItemTextProps = StyledPrimitiveProps<ArkListboxItemTextProps>;
export type ListboxItemIndicatorProps = StyledPrimitiveProps<ArkListboxItemIndicatorProps>;
export type ListboxEmptyProps = StyledPrimitiveProps<ArkListboxEmptyProps>;
export type ListboxContextProps<T extends CollectionItem = CollectionItem> =
  ArkListboxContextProps<T>;
export type ListboxItemContextProps = ArkListboxItemContextProps;

export interface ListboxRootComponent {
  <T extends CollectionItem>(
    props: ListboxRootProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}

export interface ListboxRootProviderComponent {
  <T extends CollectionItem>(
    props: ListboxRootProviderProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}
