import type {
  FloatingPanelBodyProps as ABody,
  FloatingPanelCloseTriggerProps as AClose,
  FloatingPanelContentProps as AContent,
  FloatingPanelContextProps as AContext,
  FloatingPanelControlProps as AControl,
  FloatingPanelDragTriggerProps as ADrag,
  FloatingPanelHeaderProps as AHeader,
  FloatingPanelPositionerProps as APositioner,
  FloatingPanelResizeTriggerProps as AResize,
  FloatingPanelRootProps as ARoot,
  FloatingPanelRootProviderProps as ARootProvider,
  FloatingPanelStageTriggerProps as AStage,
  FloatingPanelTitleProps as ATitle,
  FloatingPanelTriggerProps as ATrigger,
} from '@ark-ui/react/floating-panel';
import type { PortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { FloatingPanelVariants } from './floating-panel.recipe';
export type FloatingPanelRootProps = RecipeProps<ARoot, FloatingPanelVariants>;
export type FloatingPanelRootProviderProps = RecipeProps<ARootProvider, FloatingPanelVariants>;
export type FloatingPanelBodyProps = StyledPrimitiveProps<ABody>;
export type FloatingPanelCloseTriggerProps = StyledPrimitiveProps<AClose>;
export type FloatingPanelContentProps = StyledPrimitiveProps<AContent>;
export type FloatingPanelContextProps = AContext;
export type FloatingPanelControlProps = StyledPrimitiveProps<AControl>;
export type FloatingPanelDragTriggerProps = StyledPrimitiveProps<ADrag>;
export type FloatingPanelHeaderProps = StyledPrimitiveProps<AHeader>;
export type FloatingPanelPositionerProps = StyledPrimitiveProps<APositioner>;
export type FloatingPanelResizeTriggerProps = StyledPrimitiveProps<AResize>;
export type FloatingPanelStageTriggerProps = StyledPrimitiveProps<AStage>;
export type FloatingPanelTitleProps = StyledPrimitiveProps<ATitle>;
export type FloatingPanelTriggerProps = StyledPrimitiveProps<ATrigger>;
export type FloatingPanelPortalProps = PropsWithChildren<PortalProps>;
