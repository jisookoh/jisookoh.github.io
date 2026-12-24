import type { HTMLArkProps } from '@ark-ui/react/factory';

import type { StyledPrimitiveProps } from '../../internal';
import type { SkeletonVariants } from './skeleton.recipe';

type NativeSkeletonRootProps = StyledPrimitiveProps<HTMLArkProps<'div'>, SkeletonVariants>;

export interface SkeletonRootProps extends NativeSkeletonRootProps {
  /** Whether the placeholder is shown. When false, wrapped content is rendered normally. */
  loading?: boolean;
}

export type SkeletonProps = SkeletonRootProps;
