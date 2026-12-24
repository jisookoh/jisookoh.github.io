import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Field as PublicField } from '@repo/ui';

import { Field, FieldRoot, fieldRecipe } from './index';
import type { FieldRootProps } from './index';

const typeExample = {
  invalid: true,
  readOnly: true,
  required: true,
  size: 'sm',
} satisfies FieldRootProps;
void typeExample;

describe('Field', () => {
  it('connects label, helper, error and semantic field state', () => {
    render(
      <Field.Root invalid readOnly required>
        <Field.Label>
          Wallet address
          <Field.RequiredIndicator>*</Field.RequiredIndicator>
        </Field.Label>
        <Field.Input />
        <Field.HelperText>Use an EVM address.</Field.HelperText>
        <Field.ErrorText>Address is invalid.</Field.ErrorText>
      </Field.Root>,
    );

    const input = screen.getByRole('textbox', { name: /Wallet address/ });
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect((input as HTMLInputElement).readOnly).toBe(true);
    expect(input.hasAttribute('required')).toBe(true);
    expect(input.getAttribute('aria-describedby')).toContain(
      screen.getByText('Use an EVM address.').id,
    );
    expect(input.getAttribute('aria-describedby')).toContain(
      screen.getByText('Address is invalid.').id,
    );
  });

  it('forwards refs, preserves the recipe class and remains root-importable', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = fieldRecipe({ size: 'sm' }).root;

    render(
      <FieldRoot ref={ref} size="sm" className="consumer-class" disabled>
        <Field.Label>Disabled field</Field.Label>
        <Field.Input />
      </FieldRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(screen.getByRole('textbox', { name: 'Disabled field' }).hasAttribute('disabled')).toBe(
      true,
    );
    expect(PublicField.Root).toBe(Field.Root);
  });
});
