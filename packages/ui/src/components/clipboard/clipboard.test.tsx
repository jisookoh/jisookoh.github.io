import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Clipboard as PublicClipboard } from '@repo/ui';

import { Clipboard, ClipboardInput, ClipboardRoot, clipboardRecipe, useClipboard } from './index';
import type { ClipboardRootProps } from './index';

const clipboardTypeExample: ClipboardRootProps = { defaultValue: '0x1234' };
void clipboardTypeExample;

function ClipboardFixture() {
  return (
    <Clipboard.Root defaultValue="0x1234">
      <Clipboard.Label>Wallet address</Clipboard.Label>
      <Clipboard.Control>
        <Clipboard.Input />
        <Clipboard.Trigger>Copy</Clipboard.Trigger>
      </Clipboard.Control>
      <Clipboard.Indicator copied="Copied">Copy address</Clipboard.Indicator>
    </Clipboard.Root>
  );
}

function ControlledClipboardFixture({ onValueChange }: { onValueChange: (value: string) => void }) {
  const clipboard = useClipboard({
    onValueChange: (details) => onValueChange(details.value),
    value: 'locked-value',
  });

  return (
    <>
      <button onClick={() => clipboard.setValue('next-value')} type="button">
        Set controlled value
      </button>
      <Clipboard.RootProvider value={clipboard}>
        <Clipboard.Label>Controlled clipboard</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input />
        </Clipboard.Control>
      </Clipboard.RootProvider>
    </>
  );
}

describe('Clipboard', () => {
  it('renders a labelled readonly input and supports copy activation from the keyboard', async () => {
    const user = userEvent.setup();
    render(<ClipboardFixture />);

    const input = screen.getByLabelText('Wallet address');
    expect(input.getAttribute('value')).toBe('0x1234');
    expect(input.hasAttribute('readonly')).toBe(true);

    await user.tab();
    expect(document.activeElement).toBe(input);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Copy to clipboard' }));
    await user.keyboard('{Enter}');

    expect(
      screen.getByRole('button', { name: 'Copied to clipboard' }).getAttribute('data-copied'),
    ).toBe('');
    expect(screen.getByText('Copied')).toBeInstanceOf(HTMLElement);
  });

  it('keeps a controlled value owned by the caller-owned Ark hook', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<ControlledClipboardFixture onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Set controlled value' }));

    expect(onValueChange).toHaveBeenCalledWith('next-value');
    expect(screen.getByLabelText('Controlled clipboard').getAttribute('value')).toBe(
      'locked-value',
    );
  });

  it('forwards refs, preserves recipe variants and is publicly importable', () => {
    const rootRef = createRef<HTMLDivElement>();
    const inputRef = createRef<HTMLInputElement>();
    const expectedClass = clipboardRecipe({ size: 'sm', variant: 'subtle' }).root;

    render(
      <ClipboardRoot ref={rootRef} size="sm" variant="subtle" className="consumer-class">
        <Clipboard.Control>
          <ClipboardInput ref={inputRef} />
        </Clipboard.Control>
      </ClipboardRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicClipboard.Root).toBe(Clipboard.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<Clipboard.Input />)).toThrow(
      'Clipboard compound components must be used within Clipboard.Root or Clipboard.RootProvider.',
    );
  });
});
