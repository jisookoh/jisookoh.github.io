import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { TagsInput as PublicTagsInput } from '@repo/ui';

import { TagsInput, TagsInputRoot, tagsInputRecipe } from './index';
import type { TagsInputItemProps, TagsInputRootProps } from './index';

const rootTypeExample: TagsInputRootProps = {
  defaultInputValue: '',
  defaultValue: ['security'],
  name: 'tags',
};
const itemTypeExample: TagsInputItemProps = { index: 0, value: 'security' };
void rootTypeExample;
void itemTypeExample;

interface TagsInputFixtureProps extends Pick<
  TagsInputRootProps,
  | 'defaultValue'
  | 'disabled'
  | 'inputValue'
  | 'invalid'
  | 'onInputValueChange'
  | 'onValueChange'
  | 'readOnly'
  | 'value'
> {
  name?: string;
}

function TagsInputFixture({
  defaultValue = ['security'],
  disabled,
  inputValue,
  invalid,
  name,
  onInputValueChange,
  onValueChange,
  readOnly,
  value,
}: TagsInputFixtureProps) {
  return (
    <TagsInput.Root
      defaultValue={defaultValue}
      disabled={disabled}
      inputValue={inputValue}
      invalid={invalid}
      name={name}
      onInputValueChange={onInputValueChange}
      onValueChange={onValueChange}
      readOnly={readOnly}
      value={value}
    >
      <TagsInput.Label>Wallet tags</TagsInput.Label>
      <TagsInput.Control>
        <TagsInput.Context>
          {(context) => (
            <>
              {context.value.map((tag, index) => (
                <TagsInput.Item key={tag} index={index} value={tag}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger>Remove</TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                  <TagsInput.ItemInput />
                </TagsInput.Item>
              ))}
            </>
          )}
        </TagsInput.Context>
        <TagsInput.Input placeholder="Add tag" />
        <TagsInput.ClearTrigger>Clear</TagsInput.ClearTrigger>
      </TagsInput.Control>
      <TagsInput.HiddenInput />
    </TagsInput.Root>
  );
}

describe('TagsInput', () => {
  it('is available from the package public API', () => {
    expect(PublicTagsInput.Root).toBe(TagsInput.Root);
  });

  it('adds tags, announces item controls and serializes one form value', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="tags-form">
        <TagsInputFixture name="tags" />
      </form>,
    );
    const input = screen.getByRole('textbox', { name: /Wallet tags/ });
    const form = screen.getByTestId('tags-form') as HTMLFormElement;

    expect(new FormData(form).get('tags')).toBe('security');
    await user.type(input, 'payments{Enter}');
    expect(screen.getByText('payments')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Delete tag payments' })).not.toBeNull();
    await waitFor(() =>
      expect(form.querySelector('input[name="tags"]')?.getAttribute('value')).toBe(
        'security, payments',
      ),
    );

    await user.click(screen.getByRole('button', { name: 'Delete tag payments' }));
    expect(screen.queryByText('payments')).toBeNull();
    expect(form.querySelector('input[name="tags"]')?.getAttribute('value')).toBe('security');
  });

  it('uses ArrowLeft/Right, Backspace, Enter and Escape for tag focus and editing', async () => {
    const user = userEvent.setup();
    render(<TagsInputFixture defaultValue={['security', 'payments']} />);
    const input = screen.getByRole('textbox', { name: /Wallet tags/ });
    await user.click(input);
    await user.keyboard('{ArrowLeft}');

    await waitFor(() =>
      expect(document.querySelector('[data-part="item-preview"][data-highlighted]')).not.toBeNull(),
    );
    await user.keyboard('{Enter}');
    const itemInput = screen.getByRole('textbox', { name: /Editing tag payments/ });
    expect(itemInput.hasAttribute('hidden')).toBe(false);
    itemInput.focus();
    await user.keyboard('{Escape}');
    expect(
      screen.getByText('payments').closest('[data-part="item-preview"]')?.hasAttribute('hidden'),
    ).toBe(false);

    await user.click(input);
    await user.keyboard('{Backspace}');
    expect(screen.queryByText('payments')).toBeNull();
  });

  it('keeps controlled value and inputValue owned by the caller', async () => {
    const user = userEvent.setup();
    const onInputValueChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <TagsInputFixture
        inputValue=""
        onInputValueChange={onInputValueChange}
        onValueChange={onValueChange}
        value={['controlled']}
      />,
    );
    const input = screen.getByRole('textbox', { name: /Wallet tags/ });
    await user.type(input, 'new');
    await user.keyboard('{Enter}');

    expect(onInputValueChange).toHaveBeenCalled();
    expect(screen.getByText('controlled')).not.toBeNull();
    expect(screen.queryByText('new')).toBeNull();
  });

  it('propagates disabled, invalid and readonly state', () => {
    const { container, rerender } = render(<TagsInputFixture disabled invalid />);
    let input = screen.getByRole('textbox', {
      name: /Wallet tags/,
    }) as HTMLInputElement;
    let root = container.querySelector('[data-scope="tags-input"][data-part="root"]');
    expect(input.disabled).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(root?.hasAttribute('data-disabled')).toBe(true);

    rerender(<TagsInputFixture readOnly />);
    input = screen.getByRole('textbox', {
      name: /Wallet tags/,
    }) as HTMLInputElement;
    root = container.querySelector('[data-scope="tags-input"][data-part="root"]');
    expect(input.disabled).toBe(true);
    expect(root?.hasAttribute('data-readonly')).toBe(true);
  });

  it('forwards refs, applies static recipe variants and guards styled context', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = tagsInputRecipe({ size: 'sm', variant: 'subtle' }).root;
    const { unmount } = render(
      <TagsInputRoot ref={rootRef} size="sm" variant="subtle" className="consumer-class">
        <TagsInput.Control>
          <TagsInput.Input />
        </TagsInput.Control>
      </TagsInputRoot>,
    );
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    unmount();
    expect(() => render(<TagsInput.Input />)).toThrow(
      'TagsInput compound components must be used within TagsInput.Root or TagsInput.RootProvider.',
    );
  });

  it('renders and hydrates deterministic string items', async () => {
    const markup = renderToString(<TagsInputFixture />);
    expect(markup).toContain('data-scope="tags-input"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args);
    });
    const root = hydrateRoot(container, <TagsInputFixture />);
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
