import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Editable as PublicEditable } from '@repo/ui';

import { Editable, EditableRoot, editableRecipe } from './index';
import type { EditableInputProps, EditableRootProps } from './index';

const rootTypeExample: EditableRootProps = {
  defaultEdit: false,
  defaultValue: 'Wallet',
  name: 'walletName',
};
const inputTypeExample: EditableInputProps = { form: 'profile-form' };
void rootTypeExample;
void inputTypeExample;

interface EditableFixtureProps extends Pick<
  EditableRootProps,
  | 'defaultValue'
  | 'disabled'
  | 'edit'
  | 'invalid'
  | 'onEditChange'
  | 'onInteractOutside'
  | 'onValueChange'
  | 'readOnly'
  | 'value'
> {
  name?: string;
}

function EditableFixture({
  defaultValue = 'Primary wallet',
  disabled,
  edit,
  invalid,
  name,
  onEditChange,
  onInteractOutside,
  onValueChange,
  readOnly,
  value,
}: EditableFixtureProps) {
  return (
    <Editable.Root
      activationMode="none"
      defaultValue={defaultValue}
      disabled={disabled}
      edit={edit}
      invalid={invalid}
      finalFocusEl={() => document.querySelector('[data-part="edit-trigger"]')}
      name={name}
      onEditChange={onEditChange}
      onInteractOutside={onInteractOutside}
      onValueChange={onValueChange}
      readOnly={readOnly}
      submitMode="enter"
      value={value}
    >
      <Editable.Label>Wallet name</Editable.Label>
      <Editable.Area>
        <Editable.Preview />
        <Editable.Input />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger>Edit</Editable.EditTrigger>
        <Editable.SubmitTrigger>Save</Editable.SubmitTrigger>
        <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
      </Editable.Control>
      <Editable.Context>
        {(context) => <output data-testid="editable-value">{context.value}</output>}
      </Editable.Context>
    </Editable.Root>
  );
}

describe('Editable', () => {
  it('is available from the package public API', () => {
    expect(PublicEditable.Root).toBe(Editable.Root);
  });

  it('edits and submits an uncontrolled value with Enter', async () => {
    const user = userEvent.setup();
    render(<EditableFixture />);

    await user.click(screen.getByRole('button', { name: 'edit' }));
    const input = screen.getByRole('textbox', { name: 'editable input' });
    expect(input.hasAttribute('hidden')).toBe(false);
    input.focus();

    await user.clear(input);
    await user.type(input, 'Treasury');
    await user.keyboard('{Enter}');

    expect(document.querySelector('[data-part="preview"]')?.hasAttribute('hidden')).toBe(false);
    expect(screen.getByRole('button', { name: 'edit' }).hasAttribute('hidden')).toBe(false);
  });

  it('cancels with Escape, restores the previous value and returns focus', async () => {
    const user = userEvent.setup();
    render(<EditableFixture />);
    const editTrigger = screen.getByRole('button', { name: 'edit' });

    await user.click(editTrigger);
    const input = screen.getByRole('textbox', { name: 'editable input' });
    input.focus();
    await user.clear(input);
    await user.type(input, 'Discarded');
    await user.keyboard('{Escape}');

    expect(document.querySelector('[data-part="preview"]')?.hasAttribute('hidden')).toBe(false);
    await waitFor(() => expect(document.activeElement).toBe(editTrigger));
  });

  it('reports outside interaction and returns to preview state', async () => {
    const user = userEvent.setup();
    const onInteractOutside = vi.fn();
    render(
      <>
        <EditableFixture onInteractOutside={onInteractOutside} />
        <button type="button">Outside</button>
      </>,
    );

    await user.click(screen.getByRole('button', { name: 'edit' }));
    await user.click(screen.getByRole('button', { name: 'Outside' }));

    expect(onInteractOutside).toHaveBeenCalled();
    expect(document.querySelector('[data-part="preview"]')?.hasAttribute('hidden')).toBe(false);
  });

  it('keeps controlled value and edit state owned by the caller', async () => {
    const user = userEvent.setup();
    const onEditChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <EditableFixture
        edit
        onEditChange={onEditChange}
        onValueChange={onValueChange}
        value="Controlled"
      />,
    );

    const input = screen.getByRole('textbox', { name: 'editable input' });
    await user.clear(input);
    await user.type(input, 'Changed');
    await user.keyboard('{Enter}');

    expect(onValueChange).toHaveBeenCalled();
    expect(onEditChange).toHaveBeenCalledWith(expect.objectContaining({ edit: false }));
    expect(screen.getByTestId('editable-value').textContent).toBe('Controlled');
    expect(input.hasAttribute('hidden')).toBe(false);
  });

  it('preserves native form value and state attributes', () => {
    const { container, rerender } = render(
      <form data-testid="editable-form">
        <EditableFixture disabled invalid name="walletName" />
      </form>,
    );
    const form = screen.getByTestId('editable-form') as HTMLFormElement;
    let input = container.querySelector('input[name="walletName"]') as HTMLInputElement;

    expect(input.disabled).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(new FormData(form).get('walletName')).toBeNull();

    rerender(<EditableFixture name="walletName" readOnly />);
    input = container.querySelector('input[name="walletName"]') as HTMLInputElement;
    expect(input.readOnly).toBe(true);
    expect(input.value).toBe('Primary wallet');
  });

  it('forwards refs, merges recipe variants and protects styled parts', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = editableRecipe({ size: 'lg', variant: 'subtle' }).root;
    const { unmount } = render(
      <EditableRoot ref={rootRef} size="lg" variant="subtle" className="consumer-class">
        <Editable.Area>
          <Editable.Preview />
          <Editable.Input />
        </Editable.Area>
      </EditableRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    unmount();
    expect(() => render(<Editable.Input />)).toThrow(
      'Editable compound components must be used within Editable.Root or Editable.RootProvider.',
    );
  });

  it('renders and hydrates deterministically', async () => {
    const markup = renderToString(<EditableFixture />);
    expect(markup).toContain('data-scope="editable"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args);
    });
    const root = hydrateRoot(container, <EditableFixture />);
    await act(async () => Promise.resolve());
    expect(
      errors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });
});
