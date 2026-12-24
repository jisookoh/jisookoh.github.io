import type { ComponentPropsWithoutRef } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { ButtonVariants } from './button.recipe';

type NativeButtonRootProps = StyledPrimitiveProps<
  ComponentPropsWithoutRef<'button'>,
  ButtonVariants
>;

export interface ButtonRootProps extends NativeButtonRootProps {
  isLoading?: boolean;
}

export type ButtonProps = ButtonRootProps;
