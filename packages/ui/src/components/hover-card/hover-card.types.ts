import type {
  HoverCardArrowProps as ArkHoverCardArrowProps,
  HoverCardArrowTipProps as ArkHoverCardArrowTipProps,
  HoverCardContentProps as ArkHoverCardContentProps,
  HoverCardContextProps as ArkHoverCardContextProps,
  HoverCardPositionerProps as ArkHoverCardPositionerProps,
  HoverCardRootProps as ArkHoverCardRootProps,
  HoverCardRootProviderProps as ArkHoverCardRootProviderProps,
  HoverCardTriggerProps as ArkHoverCardTriggerProps,
} from '@ark-ui/react/hover-card';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { HoverCardVariants } from './hover-card.recipe';

export type HoverCardRootProps = RecipeProps<ArkHoverCardRootProps, HoverCardVariants>;
export type HoverCardRootProviderProps = RecipeProps<
  ArkHoverCardRootProviderProps,
  HoverCardVariants
>;
export type HoverCardTriggerProps = StyledPrimitiveProps<ArkHoverCardTriggerProps>;
export type HoverCardPositionerProps = StyledPrimitiveProps<ArkHoverCardPositionerProps>;
export type HoverCardContentProps = StyledPrimitiveProps<ArkHoverCardContentProps>;
export type HoverCardArrowProps = StyledPrimitiveProps<ArkHoverCardArrowProps>;
export type HoverCardArrowTipProps = StyledPrimitiveProps<ArkHoverCardArrowTipProps>;
export type HoverCardContextProps = ArkHoverCardContextProps;
export type HoverCardPortalProps = PropsWithChildren<ArkPortalProps>;
