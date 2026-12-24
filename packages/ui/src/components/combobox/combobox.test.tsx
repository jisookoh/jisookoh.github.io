import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Combobox as PublicCombobox } from '@repo/ui';

import { Check } from '../../icons';
import { Combobox, ComboboxRoot, createListCollection, comboboxRecipe } from './index';

interface Asset {
  label: string;
  symbol: string;
  value: string;
}

const collection = createListCollection<Asset>({
  items: [
    { label: 'Bitcoin', symbol: 'BTC', value: 'bitcoin' },
    { label: 'Ethereum', symbol: 'ETH', value: 'ethereum' },
    { label: 'USD Coin', symbol: 'USDC', value: 'usd-coin' },
  ],
});

interface FixtureProps {
  defaultValue?: string[];
  disabled?: boolean;
  inputValue?: string;
  invalid?: boolean;
  name?: string;
  onInputValueChange?: React.ComponentProps<typeof Combobox.Root<Asset>>['onInputValueChange'];
  onValueChange?: React.ComponentProps<typeof Combobox.Root<Asset>>['onValueChange'];
  portalContainer?: RefObject<HTMLElement | null>;
  readOnly?: boolean;
  value?: string[];
}

async function waitForDismissableLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

function Fixture(props: FixtureProps) {
  const { portalContainer, ...rootProps } = props;
  const popup = (
    <Combobox.Positioner data-testid="combobox-positioner">
      <Combobox.Content>
        <Combobox.List>
          {collection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              <Combobox.ItemText>{item.label}</Combobox.ItemText>
              <Combobox.ItemIndicator>
                <Check aria-hidden />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          ))}
        </Combobox.List>
        <Combobox.Empty>No assets</Combobox.Empty>
      </Combobox.Content>
    </Combobox.Positioner>
  );
  return (
    <Combobox.Root {...rootProps} collection={collection}>
      <Combobox.Label>Asset</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="Search assets" />
        <Combobox.ClearTrigger>Clear</Combobox.ClearTrigger>
        <Combobox.Trigger>Open</Combobox.Trigger>
      </Combobox.Control>
      {portalContainer ? (
        <Combobox.Portal container={portalContainer}>{popup}</Combobox.Portal>
      ) : (
        popup
      )}
    </Combobox.Root>
  );
}

describe('Combobox', () => {
  it('filters by input, uses keyboard navigation and selects an option', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const input = screen.getByRole('combobox', { name: 'Asset' });
    input.focus();
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    const highlighted = document.querySelector(
      '[data-part="item"][data-highlighted]',
    ) as HTMLElement;
    expect(highlighted).not.toBeNull();
    const highlightedLabel = highlighted.textContent?.replace('Selected', '') ?? '';
    await user.keyboard('{Enter}');
    expect((input as HTMLInputElement).value).toBe(highlightedLabel);
  });

  it('keeps controlled value and inputValue caller-owned with generic details', async () => {
    const user = userEvent.setup();
    const onInputValueChange = vi.fn();
    const onValueChange = vi.fn((details) => {
      const symbol: string | undefined = details.items[0]?.symbol;
      void symbol;
    });
    render(
      <Fixture
        inputValue="Bitcoin"
        value={['bitcoin']}
        onInputValueChange={onInputValueChange}
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Toggle suggestions' }));
    await user.click(screen.getByRole('option', { name: /Ethereum/ }));
    expect(onValueChange).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Toggle suggestions' }));
    expect(screen.getByRole('option', { name: /Bitcoin/ }).getAttribute('aria-selected')).toBe(
      'true',
    );
  });

  it('preserves name/form behavior and disabled, invalid and readonly state', () => {
    const { rerender } = render(
      <form data-testid="form">
        <Fixture name="asset" defaultValue={['bitcoin']} />
      </form>,
    );
    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('asset')).toBe('Bitcoin');
    expect(screen.getByRole('combobox', { name: 'Asset' }).getAttribute('name')).toBe('asset');
    rerender(<Fixture invalid readOnly />);
    const readOnlyInput = screen.getByRole('combobox', { name: 'Asset' }) as HTMLInputElement;
    expect(readOnlyInput.getAttribute('aria-invalid')).toBe('true');
    expect(readOnlyInput.readOnly).toBe(true);
    rerender(<Fixture disabled />);
    expect((screen.getByRole('combobox', { name: 'Asset' }) as HTMLInputElement).disabled).toBe(
      true,
    );
  });

  it('supports custom portals, Escape focus restoration and outside dismissal', async () => {
    const user = userEvent.setup();
    const portal = document.createElement('div');
    document.body.append(portal);
    render(
      <>
        <Fixture portalContainer={{ current: portal }} />
        <button type="button">Outside</button>
      </>,
    );
    const input = screen.getByRole('combobox', { name: 'Asset' });
    await user.click(screen.getByRole('button', { name: 'Toggle suggestions' }));
    await waitFor(() =>
      expect(portal.contains(screen.getByTestId('combobox-positioner'))).toBe(true),
    );
    await user.keyboard('{Escape}');
    expect(document.activeElement).toBe(input);
    await user.click(screen.getByRole('button', { name: 'Toggle suggestions' }));
    await waitForDismissableLayer();
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
    fireEvent.focusIn(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(input.getAttribute('aria-expanded')).toBe('false'));
    portal.remove();
  });

  it('forwards refs, applies static variants, guards context and hydrates on the client', async () => {
    const ref = createRef<HTMLDivElement>();
    const { unmount } = render(
      <ComboboxRoot
        ref={ref}
        collection={collection}
        size="lg"
        variant="subtle"
        className="consumer"
      >
        <Combobox.Control>
          <Combobox.Input />
        </Combobox.Control>
      </ComboboxRoot>,
    );
    expect(ref.current?.className).toContain(
      comboboxRecipe({ size: 'lg', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicCombobox.Root).toBe(Combobox.Root);
    unmount();
    expect(() => render(<Combobox.Input />)).toThrow(
      'Combobox compound components must be used within Combobox.Root or Combobox.RootProvider.',
    );
    const view = <Fixture />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="combobox"');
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
