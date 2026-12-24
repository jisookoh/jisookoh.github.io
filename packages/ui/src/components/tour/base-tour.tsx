'use client';
import {
  Tour as Ark,
  useTour,
  useTourContext,
  waitForElement,
  waitForElementValue,
  waitForEvent,
  waitForPromise,
} from '@ark-ui/react/tour';
import { Portal } from '../../internal/portal';
export const BaseTourRoot = Ark.Root;
export const BaseTourBackdrop = Ark.Backdrop;
export const BaseTourSpotlight = Ark.Spotlight;
export const BaseTourPositioner = Ark.Positioner;
export const BaseTourContent = Ark.Content;
export const BaseTourArrow = Ark.Arrow;
export const BaseTourArrowTip = Ark.ArrowTip;
export const BaseTourTitle = Ark.Title;
export const BaseTourDescription = Ark.Description;
export const BaseTourProgressText = Ark.ProgressText;
export const BaseTourControl = Ark.Control;
export const BaseTourActionTrigger = Ark.ActionTrigger;
export const BaseTourCloseTrigger = Ark.CloseTrigger;
export const BaseTourContext = Ark.Context;
export const BaseTourActions = Ark.Actions;
export const BaseTourPortal = Portal;
export {
  useTour,
  useTourContext,
  waitForElement,
  waitForElementValue,
  waitForEvent,
  waitForPromise,
};
