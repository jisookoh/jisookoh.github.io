import type { ComponentPropsWithoutRef } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { ChipsVariants } from './chips.recipe';

export type ChipsRootProps = StyledPrimitiveProps<ComponentPropsWithoutRef<'span'>, ChipsVariants>;

export type ChipsProps = ChipsRootProps;
