'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseFieldContext,
  BaseFieldErrorText,
  BaseFieldHelperText,
  BaseFieldInput,
  BaseFieldItem,
  BaseFieldLabel,
  BaseFieldRequiredIndicator,
  BaseFieldRoot,
  BaseFieldRootProvider,
  BaseFieldSelect,
  BaseFieldTextarea,
} from './base-field';
import { FieldStyleProvider, useFieldStyles } from './field.context';
import { fieldRecipe } from './field.recipe';
import type {
  FieldErrorTextProps,
  FieldHelperTextProps,
  FieldInputProps,
  FieldItemProps,
  FieldLabelProps,
  FieldRequiredIndicatorProps,
  FieldRootProps,
  FieldRootProviderProps,
  FieldSelectProps,
  FieldTextareaProps,
} from './field.types';

export const FieldRoot = forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot(
  { className, size, ...props },
  ref,
) {
  const styles = fieldRecipe({ size });
  return (
    <FieldStyleProvider value={styles}>
      <BaseFieldRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </FieldStyleProvider>
  );
});
FieldRoot.displayName = 'Field.Root';

export const FieldRootProvider = forwardRef<HTMLDivElement, FieldRootProviderProps>(
  function FieldRootProvider({ className, size, ...props }, ref) {
    const styles = fieldRecipe({ size });
    return (
      <FieldStyleProvider value={styles}>
        <BaseFieldRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </FieldStyleProvider>
    );
  },
);
FieldRootProvider.displayName = 'Field.RootProvider';

export function FieldItem({ children, ...props }: FieldItemProps) {
  const styles = useFieldStyles();
  return <BaseFieldItem {...props}>{children}</BaseFieldItem>;
}
FieldItem.displayName = 'Field.Item';

export const FieldLabel = forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { children, className, required, ...props },
  ref,
) {
  const s = useFieldStyles();
  return (
    <BaseFieldLabel {...props} ref={ref} className={mergeClassNames(s.label, className)}>
      {children}
      {required ? (
        <span aria-hidden="true" className={s.requiredIndicator}>
          *
        </span>
      ) : null}
    </BaseFieldLabel>
  );
});
FieldLabel.displayName = 'Field.Label';

export const FieldRequiredIndicator = forwardRef<HTMLSpanElement, FieldRequiredIndicatorProps>(
  function FieldRequiredIndicator({ className, ...props }, ref) {
    const s = useFieldStyles();
    return (
      <BaseFieldRequiredIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.requiredIndicator, className)}
      />
    );
  },
);
FieldRequiredIndicator.displayName = 'Field.RequiredIndicator';

export const FieldInput = forwardRef<HTMLInputElement, FieldInputProps>(function FieldInput(
  { className, ...props },
  ref,
) {
  const s = useFieldStyles();
  return <BaseFieldInput {...props} ref={ref} className={mergeClassNames(s.input, className)} />;
});
FieldInput.displayName = 'Field.Input';

export const FieldTextarea = forwardRef<HTMLTextAreaElement, FieldTextareaProps>(
  function FieldTextarea({ className, ...props }, ref) {
    const s = useFieldStyles();
    return (
      <BaseFieldTextarea {...props} ref={ref} className={mergeClassNames(s.textarea, className)} />
    );
  },
);
FieldTextarea.displayName = 'Field.Textarea';

export const FieldSelect = forwardRef<HTMLSelectElement, FieldSelectProps>(function FieldSelect(
  { className, ...props },
  ref,
) {
  const s = useFieldStyles();
  return <BaseFieldSelect {...props} ref={ref} className={mergeClassNames(s.select, className)} />;
});
FieldSelect.displayName = 'Field.Select';

export const FieldHelperText = forwardRef<HTMLSpanElement, FieldHelperTextProps>(
  function FieldHelperText({ className, ...props }, ref) {
    const s = useFieldStyles();
    return (
      <BaseFieldHelperText
        {...props}
        ref={ref}
        className={mergeClassNames(s.helperText, className)}
      />
    );
  },
);
FieldHelperText.displayName = 'Field.HelperText';

export const FieldErrorText = forwardRef<HTMLSpanElement, FieldErrorTextProps>(
  function FieldErrorText({ className, ...props }, ref) {
    const s = useFieldStyles();
    return (
      <BaseFieldErrorText
        {...props}
        ref={ref}
        className={mergeClassNames(s.errorText, className)}
      />
    );
  },
);
FieldErrorText.displayName = 'Field.ErrorText';

export const FieldContext = BaseFieldContext;
export const Field = {
  Context: FieldContext,
  ErrorText: FieldErrorText,
  HelperText: FieldHelperText,
  Input: FieldInput,
  Item: FieldItem,
  Label: FieldLabel,
  RequiredIndicator: FieldRequiredIndicator,
  Root: FieldRoot,
  RootProvider: FieldRootProvider,
  Select: FieldSelect,
  Textarea: FieldTextarea,
} as const;
