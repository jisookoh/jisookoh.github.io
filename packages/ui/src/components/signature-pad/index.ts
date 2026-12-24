'use client';

export {
  SignaturePad,
  SignaturePadClearTrigger,
  SignaturePadContext,
  SignaturePadControl,
  SignaturePadGuide,
  SignaturePadHiddenInput,
  SignaturePadLabel,
  SignaturePadRoot,
  SignaturePadRootProvider,
  SignaturePadSegment,
} from './signature-pad';
export { useSignaturePad, useSignaturePadContext } from './base-signature-pad';
export { signaturePadRecipe } from './signature-pad.recipe';
export type { SignaturePadVariants } from './signature-pad.recipe';
export type {
  SignaturePadClearTriggerProps,
  SignaturePadContextProps,
  SignaturePadControlProps,
  SignaturePadGuideProps,
  SignaturePadHiddenInputProps,
  SignaturePadLabelProps,
  SignaturePadRootProps,
  SignaturePadRootProviderProps,
  SignaturePadSegmentProps,
} from './signature-pad.types';
export type {
  SignaturePadDrawDetails,
  SignaturePadDrawEndDetails,
  SignaturePadDrawingOptions,
  UseSignaturePadContext,
  UseSignaturePadProps,
  UseSignaturePadReturn,
} from '@ark-ui/react/signature-pad';
