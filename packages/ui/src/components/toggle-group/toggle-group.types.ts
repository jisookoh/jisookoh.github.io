import type {
  ToggleGroupContextProps as ArkToggleGroupContextProps,
  ToggleGroupItemProps as ArkToggleGroupItemProps,
  ToggleGroupRootProps as ArkToggleGroupRootProps,
  ToggleGroupRootProviderProps as ArkToggleGroupRootProviderProps,
} from '@ark-ui/react/toggle-group';
import type { StyledPrimitiveProps } from '../../internal';
import type { ToggleGroupVariants } from './toggle-group.recipe';
export type ToggleGroupRootProps = StyledPrimitiveProps<
  ArkToggleGroupRootProps,
  ToggleGroupVariants
>;
export type ToggleGroupRootProviderProps = StyledPrimitiveProps<
  ArkToggleGroupRootProviderProps,
  ToggleGroupVariants
>;
export type ToggleGroupItemProps = StyledPrimitiveProps<ArkToggleGroupItemProps>;
export type ToggleGroupContextProps = ArkToggleGroupContextProps;
