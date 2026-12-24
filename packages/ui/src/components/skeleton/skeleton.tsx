import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import { BaseSkeleton } from './base-skeleton';
import { skeletonRecipe } from './skeleton.recipe';
import type { SkeletonRootProps } from './skeleton.types';

export const SkeletonRoot = forwardRef<HTMLDivElement, SkeletonRootProps>(function SkeletonRoot(
  {
    'aria-hidden': ariaHidden,
    animation,
    asChild = false,
    className,
    inert,
    loading = true,
    shape,
    ...props
  },
  ref,
) {
  const resolvedShape = shape ?? 'rounded';

  return (
    <BaseSkeleton
      {...props}
      aria-hidden={loading ? true : ariaHidden}
      asChild={asChild}
      className={mergeClassNames(skeletonRecipe({ animation, shape: resolvedShape }), className)}
      data-loading={loading || undefined}
      inert={loading ? true : inert}
      ref={ref}
    />
  );
});
SkeletonRoot.displayName = 'Skeleton.Root';

export const Skeleton = Object.assign(SkeletonRoot, {
  Root: SkeletonRoot,
}) as typeof SkeletonRoot & { readonly Root: typeof SkeletonRoot };
