import type {
  SwitchContextProps as ArkSwitchContextProps,
  SwitchControlProps as ArkSwitchControlProps,
  SwitchHiddenInputProps as ArkSwitchHiddenInputProps,
  SwitchLabelProps as ArkSwitchLabelProps,
  SwitchRootProps as ArkSwitchRootProps,
  SwitchRootProviderProps as ArkSwitchRootProviderProps,
  SwitchThumbProps as ArkSwitchThumbProps,
} from '@ark-ui/react/switch';
import type { StyledPrimitiveProps } from '../../internal';
import type { SwitchVariants } from './switch.recipe';
export type SwitchRootProps = StyledPrimitiveProps<ArkSwitchRootProps, SwitchVariants>;
export type SwitchRootProviderProps = StyledPrimitiveProps<
  ArkSwitchRootProviderProps,
  SwitchVariants
>;
export type SwitchLabelProps = StyledPrimitiveProps<ArkSwitchLabelProps>;
export type SwitchControlProps = StyledPrimitiveProps<ArkSwitchControlProps>;
export type SwitchThumbProps = StyledPrimitiveProps<ArkSwitchThumbProps>;
export type SwitchHiddenInputProps = StyledPrimitiveProps<ArkSwitchHiddenInputProps>;
export type SwitchContextProps = ArkSwitchContextProps;
