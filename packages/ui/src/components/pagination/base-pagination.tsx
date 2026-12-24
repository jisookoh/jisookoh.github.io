'use client';

import {
  Pagination as ArkPagination,
  usePagination,
  usePaginationContext,
} from '@ark-ui/react/pagination';

export const BasePaginationRoot = ArkPagination.Root;
export const BasePaginationRootProvider = ArkPagination.RootProvider;
export const BasePaginationItem = ArkPagination.Item;
export const BasePaginationEllipsis = ArkPagination.Ellipsis;
export const BasePaginationFirstTrigger = ArkPagination.FirstTrigger;
export const BasePaginationPrevTrigger = ArkPagination.PrevTrigger;
export const BasePaginationNextTrigger = ArkPagination.NextTrigger;
export const BasePaginationLastTrigger = ArkPagination.LastTrigger;
export const BasePaginationContext = ArkPagination.Context;

export { usePagination, usePaginationContext };
