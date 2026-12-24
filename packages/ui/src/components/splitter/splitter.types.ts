import type * as ArkSplitter from '@ark-ui/react/splitter';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { SplitterVariants } from './splitter.recipe';

export type SplitterRootProps = RecipeProps<ArkSplitter.SplitterRootProps, SplitterVariants>;
export type SplitterRootProviderProps = RecipeProps<
  ArkSplitter.SplitterRootProviderProps,
  SplitterVariants
>;
export type SplitterPanelProps = StyledPrimitiveProps<ArkSplitter.SplitterPanelProps>;
export type SplitterResizeTriggerProps =
  StyledPrimitiveProps<ArkSplitter.SplitterResizeTriggerProps>;
export type SplitterResizeTriggerIndicatorProps =
  StyledPrimitiveProps<ArkSplitter.SplitterResizeTriggerIndicatorProps>;
export type SplitterContextProps = ArkSplitter.SplitterContextProps;
