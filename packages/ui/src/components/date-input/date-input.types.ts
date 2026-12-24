import type {
  DateInputContextProps as AContext,
  DateInputControlProps as AControl,
  DateInputHiddenInputProps as AHidden,
  DateInputLabelProps as ALabel,
  DateInputRootProps as ARoot,
  DateInputRootProviderProps as ARootProvider,
  DateInputSegmentContextProps as ASegmentContext,
  DateInputSegmentGroupProps as ASegmentGroup,
  DateInputSegmentProps as ASegment,
} from '@ark-ui/react/date-input';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { DateInputVariants } from './date-input.recipe';
export type DateInputRootProps = RecipeProps<ARoot, DateInputVariants>;
export type DateInputRootProviderProps = RecipeProps<ARootProvider, DateInputVariants>;
export type DateInputLabelProps = StyledPrimitiveProps<ALabel>;
export type DateInputControlProps = StyledPrimitiveProps<AControl>;
export type DateInputSegmentGroupProps = StyledPrimitiveProps<ASegmentGroup>;
export type DateInputSegmentProps = StyledPrimitiveProps<ASegment>;
export type DateInputHiddenInputProps = StyledPrimitiveProps<AHidden>;
export type DateInputContextProps = AContext;
export type DateInputSegmentContextProps = ASegmentContext;
