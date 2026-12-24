import type {
  TourActionTriggerProps as AAction,
  TourActionsProps as AActions,
  TourArrowProps as AArrow,
  TourArrowTipProps as AArrowTip,
  TourBackdropProps as ABackdrop,
  TourCloseTriggerProps as AClose,
  TourContentProps as AContent,
  TourContextProps as AContext,
  TourControlProps as AControl,
  TourDescriptionProps as ADescription,
  TourPositionerProps as APositioner,
  TourProgressTextProps as AProgress,
  TourRootProps as ARoot,
  TourSpotlightProps as ASpotlight,
  TourTitleProps as ATitle,
} from '@ark-ui/react/tour';
import type { PortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { TourVariants } from './tour.recipe';
export type TourRootProps = RecipeProps<ARoot, TourVariants>;
export type TourActionTriggerProps = StyledPrimitiveProps<AAction>;
export type TourActionsProps = AActions;
export type TourArrowProps = StyledPrimitiveProps<AArrow>;
export type TourArrowTipProps = StyledPrimitiveProps<AArrowTip>;
export type TourBackdropProps = StyledPrimitiveProps<ABackdrop>;
export type TourCloseTriggerProps = StyledPrimitiveProps<AClose>;
export type TourContentProps = StyledPrimitiveProps<AContent>;
export type TourContextProps = AContext;
export type TourControlProps = StyledPrimitiveProps<AControl>;
export type TourDescriptionProps = StyledPrimitiveProps<ADescription>;
export type TourPositionerProps = StyledPrimitiveProps<APositioner>;
export type TourProgressTextProps = StyledPrimitiveProps<AProgress>;
export type TourSpotlightProps = StyledPrimitiveProps<ASpotlight>;
export type TourTitleProps = StyledPrimitiveProps<ATitle>;
export type TourPortalProps = PropsWithChildren<PortalProps>;
