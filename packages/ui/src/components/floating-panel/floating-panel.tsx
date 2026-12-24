'use client';
import { createStyledPart } from '../../internal';
import * as B from './base-floating-panel';
import { FloatingPanelStyleProvider, useFloatingPanelStyles } from './floating-panel.context';
import { floatingPanelRecipe } from './floating-panel.recipe';
import type * as T from './floating-panel.types';
export function FloatingPanelRoot({ size, variant, ...props }: T.FloatingPanelRootProps) {
  return (
    <FloatingPanelStyleProvider value={floatingPanelRecipe({ size, variant })}>
      <B.BaseFloatingPanelRoot {...props} />
    </FloatingPanelStyleProvider>
  );
}
FloatingPanelRoot.displayName = 'FloatingPanel.Root';
export function FloatingPanelRootProvider({
  size,
  variant,
  ...props
}: T.FloatingPanelRootProviderProps) {
  return (
    <FloatingPanelStyleProvider value={floatingPanelRecipe({ size, variant })}>
      <B.BaseFloatingPanelRootProvider {...props} />
    </FloatingPanelStyleProvider>
  );
}
FloatingPanelRootProvider.displayName = 'FloatingPanel.RootProvider';
export const FloatingPanelTrigger = createStyledPart<
  HTMLButtonElement,
  T.FloatingPanelTriggerProps,
  'trigger'
>(B.BaseFloatingPanelTrigger, useFloatingPanelStyles, 'trigger', 'FloatingPanel.Trigger');
export const FloatingPanelPositioner = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelPositionerProps,
  'positioner'
>(B.BaseFloatingPanelPositioner, useFloatingPanelStyles, 'positioner', 'FloatingPanel.Positioner');
export const FloatingPanelContent = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelContentProps,
  'content'
>(B.BaseFloatingPanelContent, useFloatingPanelStyles, 'content', 'FloatingPanel.Content');
export const FloatingPanelHeader = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelHeaderProps,
  'header'
>(B.BaseFloatingPanelHeader, useFloatingPanelStyles, 'header', 'FloatingPanel.Header');
export const FloatingPanelDragTrigger = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelDragTriggerProps,
  'dragTrigger'
>(
  B.BaseFloatingPanelDragTrigger,
  useFloatingPanelStyles,
  'dragTrigger',
  'FloatingPanel.DragTrigger',
);
export const FloatingPanelTitle = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelTitleProps,
  'title'
>(B.BaseFloatingPanelTitle, useFloatingPanelStyles, 'title', 'FloatingPanel.Title');
export const FloatingPanelControl = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelControlProps,
  'control'
>(B.BaseFloatingPanelControl, useFloatingPanelStyles, 'control', 'FloatingPanel.Control');
export const FloatingPanelStageTrigger = createStyledPart<
  HTMLButtonElement,
  T.FloatingPanelStageTriggerProps,
  'stageTrigger'
>(
  B.BaseFloatingPanelStageTrigger,
  useFloatingPanelStyles,
  'stageTrigger',
  'FloatingPanel.StageTrigger',
);
export const FloatingPanelCloseTrigger = createStyledPart<
  HTMLButtonElement,
  T.FloatingPanelCloseTriggerProps,
  'closeTrigger'
>(
  B.BaseFloatingPanelCloseTrigger,
  useFloatingPanelStyles,
  'closeTrigger',
  'FloatingPanel.CloseTrigger',
);
export const FloatingPanelBody = createStyledPart<HTMLDivElement, T.FloatingPanelBodyProps, 'body'>(
  B.BaseFloatingPanelBody,
  useFloatingPanelStyles,
  'body',
  'FloatingPanel.Body',
);
export const FloatingPanelResizeTrigger = createStyledPart<
  HTMLDivElement,
  T.FloatingPanelResizeTriggerProps,
  'resizeTrigger'
>(
  B.BaseFloatingPanelResizeTrigger,
  useFloatingPanelStyles,
  'resizeTrigger',
  'FloatingPanel.ResizeTrigger',
);
export function FloatingPanelPortal(props: T.FloatingPanelPortalProps) {
  return <B.BaseFloatingPanelPortal {...props} />;
}
FloatingPanelPortal.displayName = 'FloatingPanel.Portal';
export const FloatingPanelContext = B.BaseFloatingPanelContext;
export const FloatingPanel = {
  Body: FloatingPanelBody,
  CloseTrigger: FloatingPanelCloseTrigger,
  Content: FloatingPanelContent,
  Context: FloatingPanelContext,
  Control: FloatingPanelControl,
  DragTrigger: FloatingPanelDragTrigger,
  Header: FloatingPanelHeader,
  Portal: FloatingPanelPortal,
  Positioner: FloatingPanelPositioner,
  ResizeTrigger: FloatingPanelResizeTrigger,
  Root: FloatingPanelRoot,
  RootProvider: FloatingPanelRootProvider,
  StageTrigger: FloatingPanelStageTrigger,
  Title: FloatingPanelTitle,
  Trigger: FloatingPanelTrigger,
} as const;
