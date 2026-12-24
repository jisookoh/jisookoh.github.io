'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseAvatarContext,
  BaseAvatarFallback,
  BaseAvatarImage,
  BaseAvatarRoot,
  BaseAvatarRootProvider,
} from './base-avatar';
import { AvatarStyleProvider, useAvatarStyles } from './avatar.context';
import { avatarRecipe } from './avatar.recipe';
import type {
  AvatarFallbackProps,
  AvatarImageProps,
  AvatarRootProps,
  AvatarRootProviderProps,
} from './avatar.types';

export const AvatarRoot = forwardRef<HTMLDivElement, AvatarRootProps>(function AvatarRoot(
  { className, shape, size, ...props },
  ref,
) {
  const s = avatarRecipe({ shape, size });

  return (
    <AvatarStyleProvider value={s}>
      <BaseAvatarRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </AvatarStyleProvider>
  );
});
AvatarRoot.displayName = 'Avatar.Root';

export const AvatarRootProvider = forwardRef<HTMLDivElement, AvatarRootProviderProps>(
  function AvatarRootProvider({ className, shape, size, ...props }, ref) {
    const s = avatarRecipe({ shape, size });

    return (
      <AvatarStyleProvider value={s}>
        <BaseAvatarRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </AvatarStyleProvider>
    );
  },
);
AvatarRootProvider.displayName = 'Avatar.RootProvider';

export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { className, ...props },
  ref,
) {
  const s = useAvatarStyles();

  return <BaseAvatarImage {...props} ref={ref} className={mergeClassNames(s.image, className)} />;
});
AvatarImage.displayName = 'Avatar.Image';

export const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, ...props }, ref) {
    const s = useAvatarStyles();

    return (
      <BaseAvatarFallback {...props} ref={ref} className={mergeClassNames(s.fallback, className)} />
    );
  },
);
AvatarFallback.displayName = 'Avatar.Fallback';

export const AvatarContext = BaseAvatarContext;

export const Avatar = {
  Context: AvatarContext,
  Fallback: AvatarFallback,
  Image: AvatarImage,
  Root: AvatarRoot,
  RootProvider: AvatarRootProvider,
} as const;
