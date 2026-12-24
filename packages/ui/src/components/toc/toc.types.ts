import type {
  TocActiveChangeDetails as ArkTocActiveChangeDetails,
  TocContentProps as ArkTocContentProps,
  TocIndicatorProps as ArkTocIndicatorProps,
  TocItemData,
  TocItemProps as ArkTocItemProps,
  TocLinkProps as ArkTocLinkProps,
  TocListProps as ArkTocListProps,
  TocNavProps as ArkTocNavProps,
  TocRootProps as ArkTocRootProps,
  TocRootProviderProps as ArkTocRootProviderProps,
  TocTitleProps as ArkTocTitleProps,
  UseTocProps as ArkUseTocProps,
  UseTocReturn as ArkUseTocReturn,
} from '@ark-ui/react/toc';
import type { ReactElement, ReactNode, RefAttributes } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { TocVariants } from './toc.recipe';

export type { TocItemData } from '@ark-ui/react/toc';

export type TocActiveChangeDetails<T extends TocItemData = TocItemData> = Omit<
  ArkTocActiveChangeDetails,
  'activeItems'
> & { activeItems: T[] };

export type UseTocProps<T extends TocItemData = TocItemData> = Omit<
  ArkUseTocProps,
  'items' | 'onActiveChange'
> & {
  items: T[];
  onActiveChange?: ((details: TocActiveChangeDetails<T>) => void) | undefined;
};

export type UseTocReturn<T extends TocItemData = TocItemData> = Omit<
  ArkUseTocReturn,
  'items' | 'activeItems'
> & {
  activeItems: T[];
  items: T[];
};
export type UseTocContext<T extends TocItemData = TocItemData> = UseTocReturn<T>;

export type TocRootProps<T extends TocItemData = TocItemData> = StyledPrimitiveProps<
  Omit<ArkTocRootProps, 'items' | 'onActiveChange'> & UseTocProps<T>,
  TocVariants
>;
export type TocRootProviderProps<T extends TocItemData = TocItemData> = StyledPrimitiveProps<
  Omit<ArkTocRootProviderProps, 'value'> & { value: UseTocReturn<T> },
  TocVariants
>;
export type TocItemProps<T extends TocItemData = TocItemData> = StyledPrimitiveProps<
  Omit<ArkTocItemProps, 'item'> & { item: T }
>;
export type TocContentProps = StyledPrimitiveProps<ArkTocContentProps>;
export type TocNavProps = StyledPrimitiveProps<ArkTocNavProps>;
export type TocTitleProps = StyledPrimitiveProps<ArkTocTitleProps>;
export type TocListProps = StyledPrimitiveProps<ArkTocListProps>;
export type TocLinkProps = StyledPrimitiveProps<ArkTocLinkProps>;
export type TocIndicatorProps = StyledPrimitiveProps<ArkTocIndicatorProps>;

export interface TocContextProps<T extends TocItemData = TocItemData> {
  children: (context: UseTocContext<T>) => ReactNode;
}

export interface TocRootComponent {
  <T extends TocItemData>(props: TocRootProps<T> & RefAttributes<HTMLDivElement>): ReactElement;
  displayName?: string | undefined;
}
export interface TocRootProviderComponent {
  <T extends TocItemData>(
    props: TocRootProviderProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}
export interface TocItemComponent {
  <T extends TocItemData>(props: TocItemProps<T> & RefAttributes<HTMLLIElement>): ReactElement;
  displayName?: string | undefined;
}
