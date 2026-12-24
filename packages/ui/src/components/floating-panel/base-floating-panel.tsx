'use client';
import {
  FloatingPanel as Ark,
  useFloatingPanel,
  useFloatingPanelContext,
} from '@ark-ui/react/floating-panel';
import { Portal } from '../../internal/portal';
export const BaseFloatingPanelRoot = Ark.Root;
export const BaseFloatingPanelRootProvider = Ark.RootProvider;
export const BaseFloatingPanelTrigger = Ark.Trigger;
export const BaseFloatingPanelPositioner = Ark.Positioner;
export const BaseFloatingPanelContent = Ark.Content;
export const BaseFloatingPanelHeader = Ark.Header;
export const BaseFloatingPanelDragTrigger = Ark.DragTrigger;
export const BaseFloatingPanelTitle = Ark.Title;
export const BaseFloatingPanelControl = Ark.Control;
export const BaseFloatingPanelStageTrigger = Ark.StageTrigger;
export const BaseFloatingPanelCloseTrigger = Ark.CloseTrigger;
export const BaseFloatingPanelBody = Ark.Body;
export const BaseFloatingPanelResizeTrigger = Ark.ResizeTrigger;
export const BaseFloatingPanelContext = Ark.Context;
export const BaseFloatingPanelPortal = Portal;
export { useFloatingPanel, useFloatingPanelContext };
