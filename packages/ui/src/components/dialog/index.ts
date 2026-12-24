'use client';

export {
  Dialog,
  DialogBackdrop,
  DialogCloseTrigger,
  DialogContent,
  DialogContext,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogRootProvider,
  DialogTitle,
  DialogTrigger,
} from './dialog';
export { useDialog, useDialogContext } from './base-dialog';
export { dialogRecipe } from './dialog.recipe';
export type { DialogVariants } from './dialog.recipe';
export type {
  DialogBackdropProps,
  DialogCloseTriggerProps,
  DialogContentProps,
  DialogContextProps,
  DialogDescriptionProps,
  DialogPortalProps,
  DialogPositionerProps,
  DialogRootProps,
  DialogRootProviderProps,
  DialogTitleProps,
  DialogTriggerProps,
} from './dialog.types';
export type {
  DialogFocusOutsideEvent,
  DialogInteractOutsideEvent,
  DialogOpenChangeDetails,
  DialogPointerDownOutsideEvent,
  DialogTriggerValueChangeDetails,
  UseDialogContext,
  UseDialogProps,
  UseDialogReturn,
} from '@ark-ui/react/dialog';
