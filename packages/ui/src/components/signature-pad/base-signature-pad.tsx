'use client';

import {
  SignaturePad as ArkSignaturePad,
  useSignaturePad,
  useSignaturePadContext,
} from '@ark-ui/react/signature-pad';

export const BaseSignaturePadRoot = ArkSignaturePad.Root;
export const BaseSignaturePadRootProvider = ArkSignaturePad.RootProvider;
export const BaseSignaturePadLabel = ArkSignaturePad.Label;
export const BaseSignaturePadControl = ArkSignaturePad.Control;
export const BaseSignaturePadSegment = ArkSignaturePad.Segment;
export const BaseSignaturePadGuide = ArkSignaturePad.Guide;
export const BaseSignaturePadClearTrigger = ArkSignaturePad.ClearTrigger;
export const BaseSignaturePadHiddenInput = ArkSignaturePad.HiddenInput;
export const BaseSignaturePadContext = ArkSignaturePad.Context;

export { useSignaturePad, useSignaturePadContext };
