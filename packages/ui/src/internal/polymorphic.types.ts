import type { ComponentRef, ElementType } from 'react';

export interface ClassNameProps {
  className?: string | undefined;
}

export type ElementRef<TComponent extends ElementType> = ComponentRef<TComponent>;

export type RecipeProps<TProps, TVariantProps extends object> = Omit<TProps, keyof TVariantProps> &
  TVariantProps;

export type StyledPrimitiveProps<
  TProps,
  TVariantProps extends object = Record<never, never>,
> = Omit<RecipeProps<TProps, TVariantProps>, 'className'> & ClassNameProps;
