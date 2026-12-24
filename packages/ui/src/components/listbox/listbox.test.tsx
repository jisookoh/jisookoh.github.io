import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Listbox as PublicListbox } from '@repo/ui';

import { Check } from '../../icons';
import { createListCollection, Listbox, ListboxRoot, listboxRecipe } from './index';

interface WalletItem {
  label: string;
  networkId: number;
  value: string;
}

const items: WalletItem[] = [
  { label: 'Primary wallet', networkId: 1, value: 'primary' },
  { label: 'Treasury wallet', networkId: 10, value: 'treasury' },
  { label: 'Disabled wallet', networkId: 137, value: 'disabled', disabled: true },
] as Array<WalletItem & { disabled?: boolean }>;
const collection = createListCollection({ items });

interface FixtureProps {
  defaultValue?: string[];
  disabled?: boolean;
  onValueChange?: React.ComponentProps<typeof Listbox.Root<WalletItem>>['onValueChange'];
  value?: string[];
}

function Fixture({ defaultValue, disabled, onValueChange, value }: FixtureProps) {
  return (
    <Listbox.Root
      collection={collection}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={onValueChange}
      value={value}
    >
      <Listbox.Label>Wallet</Listbox.Label>
      <Listbox.Content>
        {collection.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            <Listbox.ItemText>{item.label}</Listbox.ItemText>
            <Listbox.ItemIndicator>
              <Check aria-hidden />
            </Listbox.ItemIndicator>
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  );
}

describe('Listbox', () => {
  it('renders accessible options and supports keyboard selection and typeahead', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const listbox = screen.getByRole('listbox', { name: 'Wallet' });
    listbox.focus();
    await user.keyboard('t');
    expect(
      screen.getByRole('option', { name: /Treasury wallet/ }).getAttribute('data-highlighted'),
    ).toBe('');
    await user.keyboard('{Enter}');
    expect(
      screen.getByRole('option', { name: /Treasury wallet/ }).getAttribute('aria-selected'),
    ).toBe('true');
  });

  it('keeps controlled value caller-owned and preserves generic item details', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn((details) => {
      const networkId: number | undefined = details.items[0]?.networkId;
      void networkId;
    });
    render(<Fixture value={['primary']} onValueChange={onValueChange} />);
    await user.click(screen.getByRole('option', { name: /Treasury wallet/ }));
    expect(onValueChange).toHaveBeenCalled();
    expect(
      screen.getByRole('option', { name: /Primary wallet/ }).getAttribute('aria-selected'),
    ).toBe('true');
  });

  it('exposes disabled state and skips disabled items', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const disabledOption = screen.getByRole('option', { name: /Disabled wallet/ });
    expect(disabledOption.getAttribute('aria-disabled')).toBe('true');
    await user.click(disabledOption);
    expect(disabledOption.getAttribute('aria-selected')).toBe('false');
  });

  it('forwards refs, composes classes, exposes recipes and guards styled parts', () => {
    const ref = createRef<HTMLDivElement>();
    const expected = listboxRecipe({ size: 'lg', variant: 'subtle' }).root;
    const { unmount } = render(
      <ListboxRoot
        ref={ref}
        collection={collection}
        size="lg"
        variant="subtle"
        className="consumer"
      >
        <Listbox.Content />
      </ListboxRoot>,
    );
    expect(ref.current?.className).toContain(expected);
    expect(ref.current?.className).toContain('consumer');
    expect(PublicListbox.Root).toBe(Listbox.Root);
    unmount();
    expect(() => render(<Listbox.Content />)).toThrow(
      'Listbox compound components must be used within Listbox.Root or Listbox.RootProvider.',
    );
  });

  it('renders and hydrates deterministic collection markup', async () => {
    const view = <Fixture defaultValue={['primary']} />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="listbox"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, view);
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
