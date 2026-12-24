'use client';

import {
  Drawer as ArkDrawer,
  useDrawer,
  useDrawerContext,
  useDrawerStackContext,
} from '@ark-ui/react/drawer';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseDrawerRoot = ArkDrawer.Root;
export const BaseDrawerRootProvider = ArkDrawer.RootProvider;
export const BaseDrawerStack = ArkDrawer.Stack;
export const BaseDrawerTrigger = ArkDrawer.Trigger;
export const BaseDrawerBackdrop = ArkDrawer.Backdrop;
export const BaseDrawerPositioner = ArkDrawer.Positioner;
export const BaseDrawerContent = ArkDrawer.Content;
export const BaseDrawerTitle = ArkDrawer.Title;
export const BaseDrawerDescription = ArkDrawer.Description;
export const BaseDrawerCloseTrigger = ArkDrawer.CloseTrigger;
export const BaseDrawerGrabber = ArkDrawer.Grabber;
export const BaseDrawerGrabberIndicator = ArkDrawer.GrabberIndicator;
export const BaseDrawerSwipeArea = ArkDrawer.SwipeArea;
export const BaseDrawerIndent = ArkDrawer.Indent;
export const BaseDrawerIndentBackground = ArkDrawer.IndentBackground;
export const BaseDrawerContext = ArkDrawer.Context;
export const BaseDrawerPortal = ArkPortal;

export { useDrawer, useDrawerContext, useDrawerStackContext };
