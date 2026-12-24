import type {
  PaginationContextProps as ArkPaginationContextProps,
  PaginationEllipsisProps as ArkPaginationEllipsisProps,
  PaginationFirstTriggerProps as ArkPaginationFirstTriggerProps,
  PaginationItemProps as ArkPaginationItemProps,
  PaginationLastTriggerProps as ArkPaginationLastTriggerProps,
  PaginationNextTriggerProps as ArkPaginationNextTriggerProps,
  PaginationPrevTriggerProps as ArkPaginationPrevTriggerProps,
  PaginationRootProps as ArkPaginationRootProps,
  PaginationRootProviderProps as ArkPaginationRootProviderProps,
} from '@ark-ui/react/pagination';

import type { StyledPrimitiveProps } from '../../internal';
import type { PaginationVariants } from './pagination.recipe';

export type PaginationRootProps = StyledPrimitiveProps<ArkPaginationRootProps, PaginationVariants>;
export type PaginationRootProviderProps = StyledPrimitiveProps<
  ArkPaginationRootProviderProps,
  PaginationVariants
>;
export type PaginationItemProps = StyledPrimitiveProps<ArkPaginationItemProps>;
export type PaginationEllipsisProps = StyledPrimitiveProps<ArkPaginationEllipsisProps>;
export type PaginationFirstTriggerProps = StyledPrimitiveProps<ArkPaginationFirstTriggerProps>;
export type PaginationPrevTriggerProps = StyledPrimitiveProps<ArkPaginationPrevTriggerProps>;
export type PaginationNextTriggerProps = StyledPrimitiveProps<ArkPaginationNextTriggerProps>;
export type PaginationLastTriggerProps = StyledPrimitiveProps<ArkPaginationLastTriggerProps>;
export type PaginationContextProps = ArkPaginationContextProps;
