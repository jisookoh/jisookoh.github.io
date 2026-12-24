'use client';

export {
  Avatar,
  AvatarContext,
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
  AvatarRootProvider,
} from './avatar';
export { useAvatar, useAvatarContext } from './base-avatar';
export { avatarRecipe } from './avatar.recipe';
export type { AvatarVariants } from './avatar.recipe';
export type {
  AvatarContextProps,
  AvatarFallbackProps,
  AvatarImageProps,
  AvatarRootProps,
  AvatarRootProviderProps,
} from './avatar.types';
export type {
  AvatarStatusChangeDetails,
  UseAvatarContext,
  UseAvatarProps,
  UseAvatarReturn,
} from '@ark-ui/react/avatar';
