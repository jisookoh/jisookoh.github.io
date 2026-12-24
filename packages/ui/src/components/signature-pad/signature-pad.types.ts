import type {
  SignaturePadClearTriggerProps as ArkSignaturePadClearTriggerProps,
  SignaturePadContextProps as ArkSignaturePadContextProps,
  SignaturePadControlProps as ArkSignaturePadControlProps,
  SignaturePadGuideProps as ArkSignaturePadGuideProps,
  SignaturePadHiddenInputProps as ArkSignaturePadHiddenInputProps,
  SignaturePadLabelProps as ArkSignaturePadLabelProps,
  SignaturePadRootProps as ArkSignaturePadRootProps,
  SignaturePadRootProviderProps as ArkSignaturePadRootProviderProps,
  SignaturePadSegmentProps as ArkSignaturePadSegmentProps,
} from '@ark-ui/react/signature-pad';

import type { StyledPrimitiveProps } from '../../internal';
import type { SignaturePadVariants } from './signature-pad.recipe';

export type SignaturePadRootProps = StyledPrimitiveProps<
  ArkSignaturePadRootProps,
  SignaturePadVariants
>;
export type SignaturePadRootProviderProps = StyledPrimitiveProps<
  ArkSignaturePadRootProviderProps,
  SignaturePadVariants
>;
export type SignaturePadLabelProps = StyledPrimitiveProps<ArkSignaturePadLabelProps>;
export type SignaturePadControlProps = StyledPrimitiveProps<ArkSignaturePadControlProps>;
export type SignaturePadSegmentProps = StyledPrimitiveProps<ArkSignaturePadSegmentProps>;
export type SignaturePadGuideProps = StyledPrimitiveProps<ArkSignaturePadGuideProps>;
export type SignaturePadClearTriggerProps = StyledPrimitiveProps<ArkSignaturePadClearTriggerProps>;
export type SignaturePadHiddenInputProps = StyledPrimitiveProps<ArkSignaturePadHiddenInputProps>;
export type SignaturePadContextProps = ArkSignaturePadContextProps;
