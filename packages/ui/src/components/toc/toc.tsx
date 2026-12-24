'use client';

import type { TocRootProps as ArkTocRootProps } from '@ark-ui/react/toc';
import type { Ref } from 'react';

import { createStyledPart, mergeClassNames } from '../../internal';
import {
  BaseTocContent,
  BaseTocIndicator,
  BaseTocItem,
  BaseTocLink,
  BaseTocList,
  BaseTocNav,
  BaseTocRoot,
  BaseTocRootProvider,
  BaseTocTitle,
  useTocContext,
} from './base-toc';
import { TocStyleProvider, useTocStyles } from './toc.context';
import { tocRecipe } from './toc.recipe';
import type {
  TocContextProps,
  TocItemComponent,
  TocItemData,
  TocItemProps,
  TocRootComponent,
  TocRootProps,
  TocRootProviderComponent,
  TocRootProviderProps,
} from './toc.types';

export const TocRoot = (<T extends TocItemData>({
  className,
  size,
  ref,
  ...props
}: TocRootProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = tocRecipe({ size });
  return (
    <TocStyleProvider value={styles}>
      <BaseTocRoot
        {...(props as ArkTocRootProps)}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </TocStyleProvider>
  );
}) as TocRootComponent;
TocRoot.displayName = 'Toc.Root';

export const TocRootProvider = (<T extends TocItemData>({
  className,
  size,
  ref,
  ...props
}: TocRootProviderProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = tocRecipe({ size });
  return (
    <TocStyleProvider value={styles}>
      <BaseTocRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </TocStyleProvider>
  );
}) as TocRootProviderComponent;
TocRootProvider.displayName = 'Toc.RootProvider';

export const TocItem = (<T extends TocItemData>({
  className,
  ref,
  ...props
}: TocItemProps<T> & { ref?: Ref<HTMLLIElement> }) => {
  const styles = useTocStyles();
  return <BaseTocItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />;
}) as TocItemComponent;
TocItem.displayName = 'Toc.Item';

export const TocContent = createStyledPart(BaseTocContent, useTocStyles, 'content', 'Toc.Content');
export const TocNav = createStyledPart(BaseTocNav, useTocStyles, 'nav', 'Toc.Nav');
export const TocTitle = createStyledPart(BaseTocTitle, useTocStyles, 'title', 'Toc.Title');
export const TocList = createStyledPart(BaseTocList, useTocStyles, 'list', 'Toc.List');
export const TocLink = createStyledPart(BaseTocLink, useTocStyles, 'link', 'Toc.Link');
export const TocIndicator = createStyledPart(
  BaseTocIndicator,
  useTocStyles,
  'indicator',
  'Toc.Indicator',
);

export function TocContext<T extends TocItemData = TocItemData>({
  children,
}: TocContextProps<T>) {
  return children(useTocContext<T>());
}
TocContext.displayName = 'Toc.Context';

export const Toc = {
  Content: TocContent,
  Context: TocContext,
  Indicator: TocIndicator,
  Item: TocItem,
  Link: TocLink,
  List: TocList,
  Nav: TocNav,
  Root: TocRoot,
  RootProvider: TocRootProvider,
  Title: TocTitle,
} as const;
