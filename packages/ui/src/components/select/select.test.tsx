import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Select as PublicSelect } from '@repo/ui';

import { Check, ChevronDown } from '../../icons';
import { createListCollection, Select, SelectRoot, selectRecipe } from './index';

interface Network {
  label: string;
  region: 'mainnet' | 'testnet';
  value: string;
}

const collection = createListCollection<Network>({
  items: [
    { label: 'Ethereum', region: 'mainnet', value: 'ethereum' },
    { label: 'Polygon', region: 'mainnet', value: 'polygon' },
    { label: 'Sepolia', region: 'testnet', value: 'sepolia', disabled: true },
  ] as Array<Network & { disabled?: boolean }>,
});

async function waitForDismissableLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

interface FixtureProps {
  defaultOpen?: boolean;
  defaultValue?: string[];
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  onValueChange?: React.ComponentProps<typeof Select.Root<Network>>['onValueChange'];
  portalContainer?: RefObject<HTMLElement | null>;
  readOnly?: boolean;
  value?: string[];
}

function Fixture({
  defaultOpen,
  defaultValue,
  disabled,
  invalid,
  name,
  onValueChange,
  portalContainer,
  readOnly,
  value,
}: FixtureProps) {
  const popup = (
    <Select.Positioner data-testid="select-positioner">
      <Select.Content>
        <Select.List>
          {collection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator>
                <Check aria-hidden />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.List>
      </Select.Content>
    </Select.Positioner>
  );
  return (
    <Select.Root
      collection={collection}
      defaultOpen={defaultOpen}
      defaultValue={defaultValue}
      disabled={disabled}
      invalid={invalid}
      name={name}
      onValueChange={onValueChange}
      positioning={{ placement: 'bottom-start' }}
      readOnly={readOnly}
      value={value}
    >
      <Select.Label>Network</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Choose network" />
          <Select.Indicator>
            <ChevronDown aria-hidden />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      {portalContainer ? <Select.Portal container={portalContainer}>{popup}</Select.Portal> : popup}
      <Select.HiddenSelect />
    </Select.Root>
  );
}

describe('Select', () => {
  it('opens, navigates, typeaheads and selects with ARIA relationships', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('combobox', { name: 'Network' });
    await user.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    screen.getByRole('listbox', { name: 'Network' }).focus();
    await user.keyboard('p');
    expect(screen.getByRole('option', { name: /Polygon/ }).hasAttribute('data-highlighted')).toBe(
      true,
    );
    await user.click(screen.getByRole('option', { name: /Polygon/ }));
    expect(trigger.textContent).toContain('Polygon');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('restores trigger focus on Escape', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Fixture />
        <button type="button">Outside</button>
      </>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Network' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    const listbox = screen.getByRole('listbox', { name: 'Network' });
    listbox.focus();
    await waitForDismissableLayer();
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('dismisses on outside interaction', async () => {
    render(
      <>
        <Fixture defaultOpen />
        <button type="button">Outside</button>
      </>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Network' });
    await waitForDismissableLayer();
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
    fireEvent.focusIn(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'));
  });

  it('supports controlled values, native form serialization and component states', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn((details) => {
      const region: Network['region'] | undefined = details.items[0]?.region;
      void region;
    });
    const { rerender } = render(
      <form data-testid="form">
        <Fixture name="network" value={['ethereum']} onValueChange={onValueChange} />
      </form>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Network' });
    await user.click(trigger);
    await user.click(screen.getByRole('option', { name: /Polygon/ }));
    expect(onValueChange).toHaveBeenCalled();
    expect(trigger.textContent).toContain('Ethereum');
    expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('network')).toBe(
      'ethereum',
    );
    expect(
      document
        .querySelector('[data-part="item"][data-value="sepolia"]')
        ?.getAttribute('aria-disabled'),
    ).toBe('true');
    rerender(<Fixture invalid readOnly />);
    const readOnlyTrigger = screen.getByRole('combobox', { name: 'Network' });
    expect(readOnlyTrigger.hasAttribute('data-invalid')).toBe(true);
    expect(readOnlyTrigger.hasAttribute('data-readonly')).toBe(true);
    rerender(<Fixture disabled />);
    expect((screen.getByRole('combobox', { name: 'Network' }) as HTMLButtonElement).disabled).toBe(
      true,
    );
  });

  it('supports custom portal containers and forwards refs with recipe variants', async () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const portalRef = { current: portal };
    const ref = createRef<HTMLDivElement>();
    render(
      <SelectRoot
        ref={ref}
        collection={collection}
        defaultOpen
        size="sm"
        variant="subtle"
        className="consumer"
      >
        <Select.Label>Network</Select.Label>
        <Select.Trigger>Open</Select.Trigger>
        <Select.Portal container={portalRef}>
          <Select.Positioner data-testid="custom">
            <Select.Content />
          </Select.Positioner>
        </Select.Portal>
      </SelectRoot>,
    );
    await waitFor(() => expect(portal.contains(screen.getByTestId('custom'))).toBe(true));
    expect(ref.current?.className).toContain(selectRecipe({ size: 'sm', variant: 'subtle' }).root);
    expect(ref.current?.className).toContain('consumer');
    expect(PublicSelect.Root).toBe(Select.Root);
    portal.remove();
  });

  it('renders and hydrates deterministic closed markup', async () => {
    const view = <Fixture defaultValue={['ethereum']} />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="select"');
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
