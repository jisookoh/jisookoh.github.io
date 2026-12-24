import type {
  FieldsetContextProps as ArkFieldsetContextProps,
  FieldsetErrorTextProps as ArkFieldsetErrorTextProps,
  FieldsetHelperTextProps as ArkFieldsetHelperTextProps,
  FieldsetLegendProps as ArkFieldsetLegendProps,
  FieldsetRootProps as ArkFieldsetRootProps,
  FieldsetRootProviderProps as ArkFieldsetRootProviderProps,
} from '@ark-ui/react/fieldset';
import type { StyledPrimitiveProps } from '../../internal';
import type { FieldsetVariants } from './fieldset.recipe';
export type FieldsetRootProps = StyledPrimitiveProps<ArkFieldsetRootProps, FieldsetVariants>;
export type FieldsetRootProviderProps = StyledPrimitiveProps<
  ArkFieldsetRootProviderProps,
  FieldsetVariants
>;
export type FieldsetLegendProps = StyledPrimitiveProps<ArkFieldsetLegendProps>;
export type FieldsetHelperTextProps = StyledPrimitiveProps<ArkFieldsetHelperTextProps>;
export type FieldsetErrorTextProps = StyledPrimitiveProps<ArkFieldsetErrorTextProps>;
export type FieldsetContextProps = ArkFieldsetContextProps;
