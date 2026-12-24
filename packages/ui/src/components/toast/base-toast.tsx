'use client';
import {
  Toast as Ark,
  Toaster as ArkToaster,
  createToaster,
  useToastContext,
} from '@ark-ui/react/toast';
import { Portal } from '../../internal/portal';
export const BaseToaster = ArkToaster;
export const BaseToastRoot = Ark.Root;
export const BaseToastTitle = Ark.Title;
export const BaseToastDescription = Ark.Description;
export const BaseToastActionTrigger = Ark.ActionTrigger;
export const BaseToastCloseTrigger = Ark.CloseTrigger;
export const BaseToastContext = Ark.Context;
export const BaseToastPortal = Portal;
export { createToaster, useToastContext };
