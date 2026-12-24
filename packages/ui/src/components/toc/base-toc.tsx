'use client';

import {
  Toc as ArkToc,
  useToc as useArkToc,
  useTocContext as useArkTocContext,
} from '@ark-ui/react/toc';
import type { UseTocProps as ArkUseTocProps } from '@ark-ui/react/toc';

import type { TocItemData, UseTocContext, UseTocProps, UseTocReturn } from './toc.types';

export const BaseTocRoot = ArkToc.Root;
export const BaseTocRootProvider = ArkToc.RootProvider;
export const BaseTocContent = ArkToc.Content;
export const BaseTocNav = ArkToc.Nav;
export const BaseTocTitle = ArkToc.Title;
export const BaseTocList = ArkToc.List;
export const BaseTocItem = ArkToc.Item;
export const BaseTocLink = ArkToc.Link;
export const BaseTocIndicator = ArkToc.Indicator;

/** Ark preserves the supplied items; this boundary retains their caller-defined metadata. */
export function useToc<T extends TocItemData = TocItemData>(
  props?: UseTocProps<T>,
): UseTocReturn<T> {
  return useArkToc(props as ArkUseTocProps) as UseTocReturn<T>;
}

export function useTocContext<T extends TocItemData = TocItemData>(): UseTocContext<T> {
  return useArkTocContext() as UseTocContext<T>;
}
