import type {
  ToastActionTriggerProps as AAction,
  ToastCloseTriggerProps as AClose,
  ToastContextProps as AContext,
  ToastDescriptionProps as ADescription,
  ToastRootProps as ARoot,
  ToastTitleProps as ATitle,
  ToasterProps as AToaster,
  CreateToasterReturn,
} from '@ark-ui/react/toast';
import type { PortalProps } from '@ark-ui/react/portal';
import type { ComponentPropsWithoutRef, PropsWithChildren, ReactNode } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { ToastVariants } from './toast.recipe';
export type ToasterProps = Omit<RecipeProps<AToaster, ToastVariants>, 'toaster'> & {
  toaster: CreateToasterReturn<ReactNode>;
};
export type ToastRootProps = StyledPrimitiveProps<ARoot>;
export type ToastStatusIconProps = StyledPrimitiveProps<ComponentPropsWithoutRef<'span'>>;
export type ToastTitleProps = StyledPrimitiveProps<ATitle>;
export type ToastDescriptionProps = StyledPrimitiveProps<ADescription>;
export type ToastActionTriggerProps = StyledPrimitiveProps<AAction>;
export type ToastCloseTriggerProps = StyledPrimitiveProps<AClose>;
export type ToastContextProps = AContext;
export type ToastPortalProps = PropsWithChildren<PortalProps>;
