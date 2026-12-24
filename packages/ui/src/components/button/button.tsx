import { forwardRef } from 'react';

import { LoaderCircle } from '../../icons';
import { mergeClassNames } from '../../internal';
import { buttonRecipe } from './button.recipe';
import type { ButtonRootProps } from './button.types';

export const ButtonRoot = forwardRef<HTMLButtonElement, ButtonRootProps>(function ButtonRoot(
  { children, className, disabled, isLoading = false, size, type = 'button', visual, ...props },
  ref,
) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      {...props}
      aria-busy={isLoading || undefined}
      data-loading={isLoading || undefined}
      disabled={isDisabled}
      ref={ref}
      className={mergeClassNames(buttonRecipe({ size, visual }), className)}
      type={type}
    >
      {children}
      {isLoading ? <LoaderCircle aria-hidden={true} data-part="spinner" focusable={false} /> : null}
    </button>
  );
});
ButtonRoot.displayName = 'Button.Root';

export const Button = Object.assign(ButtonRoot, {
  Root: ButtonRoot,
}) as typeof ButtonRoot & { readonly Root: typeof ButtonRoot };
