'use client';
import { createStyledPart } from '../../internal';
import * as B from './base-tour';
import { TourStyleProvider, useTourStyles } from './tour.context';
import { tourRecipe } from './tour.recipe';
import type * as T from './tour.types';

export function TourRoot({ size, variant, ...props }: T.TourRootProps) {
  return (
    <TourStyleProvider value={tourRecipe({ size, variant })}>
      <B.BaseTourRoot {...props} />
    </TourStyleProvider>
  );
}
TourRoot.displayName = 'Tour.Root';

export const TourBackdrop = createStyledPart<HTMLDivElement, T.TourBackdropProps, 'backdrop'>(
  B.BaseTourBackdrop,
  useTourStyles,
  'backdrop',
  'Tour.Backdrop',
);
export const TourSpotlight = createStyledPart<HTMLDivElement, T.TourSpotlightProps, 'spotlight'>(
  B.BaseTourSpotlight,
  useTourStyles,
  'spotlight',
  'Tour.Spotlight',
);
export const TourPositioner = createStyledPart<HTMLDivElement, T.TourPositionerProps, 'positioner'>(
  B.BaseTourPositioner,
  useTourStyles,
  'positioner',
  'Tour.Positioner',
);
export const TourContent = createStyledPart<HTMLDivElement, T.TourContentProps, 'content'>(
  B.BaseTourContent,
  useTourStyles,
  'content',
  'Tour.Content',
);
export const TourArrow = createStyledPart<HTMLDivElement, T.TourArrowProps, 'arrow'>(
  B.BaseTourArrow,
  useTourStyles,
  'arrow',
  'Tour.Arrow',
);
export const TourArrowTip = createStyledPart<HTMLDivElement, T.TourArrowTipProps, 'arrowTip'>(
  B.BaseTourArrowTip,
  useTourStyles,
  'arrowTip',
  'Tour.ArrowTip',
);
export const TourTitle = createStyledPart<HTMLHeadingElement, T.TourTitleProps, 'title'>(
  B.BaseTourTitle,
  useTourStyles,
  'title',
  'Tour.Title',
);
export const TourDescription = createStyledPart<
  HTMLDivElement,
  T.TourDescriptionProps,
  'description'
>(B.BaseTourDescription, useTourStyles, 'description', 'Tour.Description');
export const TourProgressText = createStyledPart<
  HTMLDivElement,
  T.TourProgressTextProps,
  'progressText'
>(B.BaseTourProgressText, useTourStyles, 'progressText', 'Tour.ProgressText');
export const TourControl = createStyledPart<HTMLDivElement, T.TourControlProps, 'control'>(
  B.BaseTourControl,
  useTourStyles,
  'control',
  'Tour.Control',
);
export const TourActionTrigger = createStyledPart<
  HTMLButtonElement,
  T.TourActionTriggerProps,
  'actionTrigger'
>(B.BaseTourActionTrigger, useTourStyles, 'actionTrigger', 'Tour.ActionTrigger');
export const TourCloseTrigger = createStyledPart<
  HTMLButtonElement,
  T.TourCloseTriggerProps,
  'closeTrigger'
>(B.BaseTourCloseTrigger, useTourStyles, 'closeTrigger', 'Tour.CloseTrigger');
export function TourPortal(props: T.TourPortalProps) {
  return <B.BaseTourPortal {...props} />;
}
TourPortal.displayName = 'Tour.Portal';

export const TourContext = B.BaseTourContext;
export const TourActions = B.BaseTourActions;
export const Tour = {
  ActionTrigger: TourActionTrigger,
  Actions: TourActions,
  Arrow: TourArrow,
  ArrowTip: TourArrowTip,
  Backdrop: TourBackdrop,
  CloseTrigger: TourCloseTrigger,
  Content: TourContent,
  Context: TourContext,
  Control: TourControl,
  Description: TourDescription,
  Portal: TourPortal,
  Positioner: TourPositioner,
  ProgressText: TourProgressText,
  Root: TourRoot,
  Spotlight: TourSpotlight,
  Title: TourTitle,
} as const;
