import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { Fieldset as PublicFieldset } from '@repo/ui';

import { Fieldset, FieldsetRoot, fieldsetRecipe } from './index';
import type { FieldsetRootProps } from './index';

const typeExample = { disabled: true, invalid: true, size: 'lg' } satisfies FieldsetRootProps;
void typeExample;

describe('Fieldset', () => {
  it('uses native grouping and exposes helper and invalid descriptions', () => {
    render(
      <Fieldset.Root invalid>
        <Fieldset.Legend>Signer policy</Fieldset.Legend>
        <Fieldset.HelperText>Select at least one signer.</Fieldset.HelperText>
        <Fieldset.ErrorText>A signer is required.</Fieldset.ErrorText>
        <input aria-label="Signer" />
      </Fieldset.Root>,
    );

    const group = screen.getByRole('group', { name: 'Signer policy' });
    expect(group.getAttribute('data-invalid')).toBe('');
    expect(group.getAttribute('aria-describedby')).toContain(
      screen.getByText('Select at least one signer.').id,
    );
    expect(group.getAttribute('aria-describedby')).toContain(
      screen.getByText('A signer is required.').id,
    );
  });

  it('forwards refs, applies variants and preserves native disabled descendants', () => {
    const ref = createRef<HTMLFieldSetElement>();
    const expectedClass = fieldsetRecipe({ size: 'lg' }).root;

    render(
      <FieldsetRoot ref={ref} disabled size="lg" className="consumer-class">
        <Fieldset.Legend>Disabled policy</Fieldset.Legend>
        <input aria-label="Disabled signer" />
      </FieldsetRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLFieldSetElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(screen.getByRole('textbox', { name: 'Disabled signer' }).matches(':disabled')).toBe(
      true,
    );
    expect(PublicFieldset.Root).toBe(Fieldset.Root);
  });
});
