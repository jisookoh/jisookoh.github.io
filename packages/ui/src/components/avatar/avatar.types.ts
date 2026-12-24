import type {
  AvatarContextProps as ArkAvatarContextProps,
  AvatarFallbackProps as ArkAvatarFallbackProps,
  AvatarImageProps as ArkAvatarImageProps,
  AvatarRootProps as ArkAvatarRootProps,
  AvatarRootProviderProps as ArkAvatarRootProviderProps,
} from '@ark-ui/react/avatar';

import type { StyledPrimitiveProps } from '../../internal';
import type { AvatarVariants } from './avatar.recipe';

export type AvatarRootProps = StyledPrimitiveProps<ArkAvatarRootProps, AvatarVariants>;
export type AvatarRootProviderProps = StyledPrimitiveProps<
  ArkAvatarRootProviderProps,
  AvatarVariants
>;
export type AvatarImageProps = StyledPrimitiveProps<ArkAvatarImageProps>;
export type AvatarFallbackProps = StyledPrimitiveProps<ArkAvatarFallbackProps>;
export type AvatarContextProps = ArkAvatarContextProps;
