import type { ComponentPropsWithoutRef } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { CalloutVariants } from './callout.recipe';

export type CalloutRootProps = StyledPrimitiveProps<
  ComponentPropsWithoutRef<'div'>,
  CalloutVariants
>;

export type CalloutIconProps = StyledPrimitiveProps<ComponentPropsWithoutRef<'span'>>;

export type CalloutTitleProps = StyledPrimitiveProps<ComponentPropsWithoutRef<'div'>>;

export type CalloutDescriptionProps = StyledPrimitiveProps<ComponentPropsWithoutRef<'div'>>;
