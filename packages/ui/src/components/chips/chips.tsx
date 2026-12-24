import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import { chipsRecipe } from './chips.recipe';
import type { ChipsRootProps } from './chips.types';

export const ChipsRoot = forwardRef<HTMLSpanElement, ChipsRootProps>(function ChipsRoot(
  { className, size, tone, ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      className={mergeClassNames(chipsRecipe({ size, tone }), className)}
    />
  );
});
ChipsRoot.displayName = 'Chips.Root';

export const Chips = Object.assign(ChipsRoot, {
  Root: ChipsRoot,
}) as typeof ChipsRoot & { readonly Root: typeof ChipsRoot };
