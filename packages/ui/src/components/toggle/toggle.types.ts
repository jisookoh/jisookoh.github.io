import type {
  ToggleContextProps as ArkToggleContextProps,
  ToggleIndicatorProps as ArkToggleIndicatorProps,
  ToggleRootProps as ArkToggleRootProps,
} from '@ark-ui/react/toggle';
import type { StyledPrimitiveProps } from '../../internal';
import type { ToggleVariants } from './toggle.recipe';
export type ToggleRootProps = StyledPrimitiveProps<ArkToggleRootProps, ToggleVariants>;
export type ToggleIndicatorProps = StyledPrimitiveProps<ArkToggleIndicatorProps>;
export type ToggleContextProps = ArkToggleContextProps;
