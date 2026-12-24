import type {
  DialogBackdropProps as ArkDialogBackdropProps,
  DialogCloseTriggerProps as ArkDialogCloseTriggerProps,
  DialogContentProps as ArkDialogContentProps,
  DialogContextProps as ArkDialogContextProps,
  DialogDescriptionProps as ArkDialogDescriptionProps,
  DialogPositionerProps as ArkDialogPositionerProps,
  DialogRootProps as ArkDialogRootProps,
  DialogRootProviderProps as ArkDialogRootProviderProps,
  DialogTitleProps as ArkDialogTitleProps,
  DialogTriggerProps as ArkDialogTriggerProps,
} from '@ark-ui/react/dialog';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { DialogVariants } from './dialog.recipe';

export type DialogRootProps = RecipeProps<ArkDialogRootProps, DialogVariants>;

export type DialogRootProviderProps = RecipeProps<ArkDialogRootProviderProps, DialogVariants>;

export type DialogTriggerProps = StyledPrimitiveProps<ArkDialogTriggerProps>;

export type DialogBackdropProps = StyledPrimitiveProps<ArkDialogBackdropProps>;

export type DialogPositionerProps = StyledPrimitiveProps<ArkDialogPositionerProps>;

export type DialogContentProps = StyledPrimitiveProps<ArkDialogContentProps>;

export type DialogTitleProps = StyledPrimitiveProps<ArkDialogTitleProps>;

export type DialogDescriptionProps = StyledPrimitiveProps<ArkDialogDescriptionProps>;

export type DialogCloseTriggerProps = StyledPrimitiveProps<ArkDialogCloseTriggerProps>;

export type DialogContextProps = ArkDialogContextProps;
export type DialogPortalProps = ArkPortalProps;
