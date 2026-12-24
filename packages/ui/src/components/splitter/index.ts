'use client';

export {
  Splitter,
  SplitterContext,
  SplitterPanel,
  SplitterResizeTrigger,
  SplitterResizeTriggerIndicator,
  SplitterRoot,
  SplitterRootProvider,
} from './splitter';
export {
  createSplitterRegistry,
  getSplitterLayout,
  useSplitter,
  useSplitterContext,
} from './base-splitter';
export { splitterRecipe } from './splitter.recipe';
export type { SplitterVariants } from './splitter.recipe';
export type {
  SplitterContextProps,
  SplitterPanelProps,
  SplitterResizeTriggerIndicatorProps,
  SplitterResizeTriggerProps,
  SplitterRootProps,
  SplitterRootProviderProps,
} from './splitter.types';
export type {
  SplitterExpandCollapseDetails,
  SplitterPanelData,
  SplitterResizeDetails,
  SplitterResizeEndDetails,
  SplitterRegistryProps,
  SplitterRegistryReturn,
  UseSplitterContext,
  UseSplitterProps,
  UseSplitterReturn,
} from '@ark-ui/react/splitter';
