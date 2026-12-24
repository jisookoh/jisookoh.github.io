'use client';

import { Dialog as ArkDialog, useDialog, useDialogContext } from '@ark-ui/react/dialog';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseDialogRoot = ArkDialog.Root;
export const BaseDialogRootProvider = ArkDialog.RootProvider;
export const BaseDialogTrigger = ArkDialog.Trigger;
export const BaseDialogBackdrop = ArkDialog.Backdrop;
export const BaseDialogPositioner = ArkDialog.Positioner;
export const BaseDialogContent = ArkDialog.Content;
export const BaseDialogTitle = ArkDialog.Title;
export const BaseDialogDescription = ArkDialog.Description;
export const BaseDialogCloseTrigger = ArkDialog.CloseTrigger;
export const BaseDialogContext = ArkDialog.Context;
export const BaseDialogPortal = ArkPortal;

export { useDialog, useDialogContext };
