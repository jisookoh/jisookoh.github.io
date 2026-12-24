'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseEditableArea,
  BaseEditableCancelTrigger,
  BaseEditableContext,
  BaseEditableControl,
  BaseEditableEditTrigger,
  BaseEditableInput,
  BaseEditableLabel,
  BaseEditablePreview,
  BaseEditableRoot,
  BaseEditableRootProvider,
  BaseEditableSubmitTrigger,
} from './base-editable';
import { EditableStyleProvider, useEditableStyles } from './editable.context';
import { editableRecipe } from './editable.recipe';
import type {
  EditableAreaProps,
  EditableCancelTriggerProps,
  EditableControlProps,
  EditableEditTriggerProps,
  EditableInputProps,
  EditableLabelProps,
  EditablePreviewProps,
  EditableRootProps,
  EditableRootProviderProps,
  EditableSubmitTriggerProps,
} from './editable.types';

export const EditableRoot = forwardRef<HTMLDivElement, EditableRootProps>(function EditableRoot(
  { className, size, variant, ...props },
  ref,
) {
  const styles = editableRecipe({ size, variant });
  return (
    <EditableStyleProvider value={styles}>
      <BaseEditableRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </EditableStyleProvider>
  );
});
EditableRoot.displayName = 'Editable.Root';

export const EditableRootProvider = forwardRef<HTMLDivElement, EditableRootProviderProps>(
  function EditableRootProvider({ className, size, variant, ...props }, ref) {
    const styles = editableRecipe({ size, variant });
    return (
      <EditableStyleProvider value={styles}>
        <BaseEditableRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </EditableStyleProvider>
    );
  },
);
EditableRootProvider.displayName = 'Editable.RootProvider';

export const EditableLabel = forwardRef<HTMLLabelElement, EditableLabelProps>(
  function EditableLabel({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.label, className)}
      />
    );
  },
);
EditableLabel.displayName = 'Editable.Label';

export const EditableArea = forwardRef<HTMLDivElement, EditableAreaProps>(function EditableArea(
  { className, ...props },
  ref,
) {
  const styles = useEditableStyles();
  return (
    <BaseEditableArea {...props} ref={ref} className={mergeClassNames(styles.area, className)} />
  );
});
EditableArea.displayName = 'Editable.Area';

export const EditablePreview = forwardRef<HTMLSpanElement, EditablePreviewProps>(
  function EditablePreview({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditablePreview
        {...props}
        ref={ref}
        className={mergeClassNames(styles.preview, className)}
      />
    );
  },
);
EditablePreview.displayName = 'Editable.Preview';

export const EditableInput = forwardRef<HTMLInputElement, EditableInputProps>(
  function EditableInput({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.input, className)}
      />
    );
  },
);
EditableInput.displayName = 'Editable.Input';

export const EditableControl = forwardRef<HTMLDivElement, EditableControlProps>(
  function EditableControl({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableControl
        {...props}
        ref={ref}
        className={mergeClassNames(styles.control, className)}
      />
    );
  },
);
EditableControl.displayName = 'Editable.Control';

export const EditableEditTrigger = forwardRef<HTMLButtonElement, EditableEditTriggerProps>(
  function EditableEditTrigger({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableEditTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.editTrigger, className)}
      />
    );
  },
);
EditableEditTrigger.displayName = 'Editable.EditTrigger';

export const EditableSubmitTrigger = forwardRef<HTMLButtonElement, EditableSubmitTriggerProps>(
  function EditableSubmitTrigger({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableSubmitTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.submitTrigger, className)}
      />
    );
  },
);
EditableSubmitTrigger.displayName = 'Editable.SubmitTrigger';

export const EditableCancelTrigger = forwardRef<HTMLButtonElement, EditableCancelTriggerProps>(
  function EditableCancelTrigger({ className, ...props }, ref) {
    const styles = useEditableStyles();
    return (
      <BaseEditableCancelTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.cancelTrigger, className)}
      />
    );
  },
);
EditableCancelTrigger.displayName = 'Editable.CancelTrigger';

export const EditableContext = BaseEditableContext;

export const Editable = {
  Area: EditableArea,
  CancelTrigger: EditableCancelTrigger,
  Context: EditableContext,
  Control: EditableControl,
  EditTrigger: EditableEditTrigger,
  Input: EditableInput,
  Label: EditableLabel,
  Preview: EditablePreview,
  Root: EditableRoot,
  RootProvider: EditableRootProvider,
  SubmitTrigger: EditableSubmitTrigger,
} as const;
