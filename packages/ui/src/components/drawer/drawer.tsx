'use client';

import { createStyledPart } from '../../internal';
import {
  BaseDrawerBackdrop,
  BaseDrawerCloseTrigger,
  BaseDrawerContent,
  BaseDrawerContext,
  BaseDrawerDescription,
  BaseDrawerGrabber,
  BaseDrawerGrabberIndicator,
  BaseDrawerIndent,
  BaseDrawerIndentBackground,
  BaseDrawerPortal,
  BaseDrawerPositioner,
  BaseDrawerRoot,
  BaseDrawerRootProvider,
  BaseDrawerStack,
  BaseDrawerSwipeArea,
  BaseDrawerTitle,
  BaseDrawerTrigger,
} from './base-drawer';
import { DrawerStyleProvider, useDrawerStyles } from './drawer.context';
import { drawerRecipe } from './drawer.recipe';
import type {
  DrawerBackdropProps,
  DrawerCloseTriggerProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerGrabberIndicatorProps,
  DrawerGrabberProps,
  DrawerIndentBackgroundProps,
  DrawerIndentProps,
  DrawerPortalProps,
  DrawerPositionerProps,
  DrawerRootProps,
  DrawerRootProviderProps,
  DrawerStackProps,
  DrawerSwipeAreaProps,
  DrawerTitleProps,
  DrawerTriggerProps,
} from './drawer.types';

export function DrawerRoot({ size, variant, ...props }: DrawerRootProps) {
  return (
    <DrawerStyleProvider value={drawerRecipe({ size, variant })}>
      <BaseDrawerRoot {...props} />
    </DrawerStyleProvider>
  );
}
DrawerRoot.displayName = 'Drawer.Root';

export function DrawerRootProvider({ size, variant, ...props }: DrawerRootProviderProps) {
  return (
    <DrawerStyleProvider value={drawerRecipe({ size, variant })}>
      <BaseDrawerRootProvider {...props} />
    </DrawerStyleProvider>
  );
}
DrawerRootProvider.displayName = 'Drawer.RootProvider';

export function DrawerStack(props: DrawerStackProps) {
  return <BaseDrawerStack {...props} />;
}
DrawerStack.displayName = 'Drawer.Stack';

export const DrawerTrigger = createStyledPart<HTMLButtonElement, DrawerTriggerProps, 'trigger'>(
  BaseDrawerTrigger,
  useDrawerStyles,
  'trigger',
  'Drawer.Trigger',
);
export const DrawerBackdrop = createStyledPart<HTMLDivElement, DrawerBackdropProps, 'backdrop'>(
  BaseDrawerBackdrop,
  useDrawerStyles,
  'backdrop',
  'Drawer.Backdrop',
);
export const DrawerPositioner = createStyledPart<
  HTMLDivElement,
  DrawerPositionerProps,
  'positioner'
>(BaseDrawerPositioner, useDrawerStyles, 'positioner', 'Drawer.Positioner');
export const DrawerContent = createStyledPart<HTMLDivElement, DrawerContentProps, 'content'>(
  BaseDrawerContent,
  useDrawerStyles,
  'content',
  'Drawer.Content',
);
export const DrawerTitle = createStyledPart<HTMLHeadingElement, DrawerTitleProps, 'title'>(
  BaseDrawerTitle,
  useDrawerStyles,
  'title',
  'Drawer.Title',
);
export const DrawerDescription = createStyledPart<
  HTMLDivElement,
  DrawerDescriptionProps,
  'description'
>(BaseDrawerDescription, useDrawerStyles, 'description', 'Drawer.Description');
export const DrawerCloseTrigger = createStyledPart<
  HTMLButtonElement,
  DrawerCloseTriggerProps,
  'closeTrigger'
>(BaseDrawerCloseTrigger, useDrawerStyles, 'closeTrigger', 'Drawer.CloseTrigger');
export const DrawerGrabber = createStyledPart<HTMLDivElement, DrawerGrabberProps, 'grabber'>(
  BaseDrawerGrabber,
  useDrawerStyles,
  'grabber',
  'Drawer.Grabber',
);
export const DrawerGrabberIndicator = createStyledPart<
  HTMLDivElement,
  DrawerGrabberIndicatorProps,
  'grabberIndicator'
>(BaseDrawerGrabberIndicator, useDrawerStyles, 'grabberIndicator', 'Drawer.GrabberIndicator');
export const DrawerSwipeArea = createStyledPart<HTMLDivElement, DrawerSwipeAreaProps, 'swipeArea'>(
  BaseDrawerSwipeArea,
  useDrawerStyles,
  'swipeArea',
  'Drawer.SwipeArea',
);
export const DrawerIndent = createStyledPart<HTMLDivElement, DrawerIndentProps, 'indent'>(
  BaseDrawerIndent,
  useDrawerStyles,
  'indent',
  'Drawer.Indent',
);
export const DrawerIndentBackground = createStyledPart<
  HTMLDivElement,
  DrawerIndentBackgroundProps,
  'indentBackground'
>(BaseDrawerIndentBackground, useDrawerStyles, 'indentBackground', 'Drawer.IndentBackground');

export function DrawerPortal(props: DrawerPortalProps) {
  return <BaseDrawerPortal {...props} />;
}
DrawerPortal.displayName = 'Drawer.Portal';

export const DrawerContext = BaseDrawerContext;

export const Drawer = {
  Backdrop: DrawerBackdrop,
  CloseTrigger: DrawerCloseTrigger,
  Content: DrawerContent,
  Context: DrawerContext,
  Description: DrawerDescription,
  Grabber: DrawerGrabber,
  GrabberIndicator: DrawerGrabberIndicator,
  Indent: DrawerIndent,
  IndentBackground: DrawerIndentBackground,
  Portal: DrawerPortal,
  Positioner: DrawerPositioner,
  Root: DrawerRoot,
  RootProvider: DrawerRootProvider,
  Stack: DrawerStack,
  SwipeArea: DrawerSwipeArea,
  Title: DrawerTitle,
  Trigger: DrawerTrigger,
} as const;
