'use client';

import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

import { mergeClassNames } from './merge-class-names';

interface StylableProps {
  className?: string | undefined;
}

export function createStyledPart<
  TElement extends HTMLElement,
  TProps extends StylableProps,
  TSlot extends string,
>(
  Base: ForwardRefExoticComponent<TProps & RefAttributes<TElement>>,
  useStyles: () => Record<TSlot, string>,
  slot: TSlot,
  displayName: string,
) {
  const Part = forwardRef<TElement, TProps>(function StyledPart({ className, ...props }, ref) {
    const styles = useStyles();
    return (
      <Base
        {...(props as unknown as TProps)}
        ref={ref}
        className={mergeClassNames(styles[slot], className)}
      />
    );
  });
  Part.displayName = displayName;
  return Part;
}
