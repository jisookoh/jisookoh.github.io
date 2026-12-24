'use client';

import {
  Splitter as ArkSplitter,
  createSplitterRegistry,
  getSplitterLayout,
  useSplitter,
  useSplitterContext,
} from '@ark-ui/react/splitter';

export const BaseSplitterRoot = ArkSplitter.Root;
export const BaseSplitterRootProvider = ArkSplitter.RootProvider;
export const BaseSplitterPanel = ArkSplitter.Panel;
export const BaseSplitterResizeTrigger = ArkSplitter.ResizeTrigger;
export const BaseSplitterResizeTriggerIndicator = ArkSplitter.ResizeTriggerIndicator;
export const BaseSplitterContext = ArkSplitter.Context;

export { createSplitterRegistry, getSplitterLayout, useSplitter, useSplitterContext };
