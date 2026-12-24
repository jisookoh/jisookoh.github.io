'use client';

import { createComponentStyleContext } from '../../internal';
import { avatarRecipe } from './avatar.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof avatarRecipe>>({
  componentName: 'Avatar',
});

export const AvatarStyleProvider = styleContext.Provider;
export const useAvatarStyles = styleContext.useStyles;
