import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Tabs, tabsRecipe } from './index';

function TabsFixture({ disableSecond = false }: { disableSecond?: boolean }) {
  return (
    <Tabs.Root defaultValue="one" activationMode="manual">
      <Tabs.List aria-label="Settings">
        <Tabs.Trigger value="one">One</Tabs.Trigger>
        <Tabs.Trigger value="two" disabled={disableSecond}>
          Two
        </Tabs.Trigger>
        <Tabs.Trigger value="three">Three</Tabs.Trigger>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="one">First panel</Tabs.Content>
      <Tabs.Content value="two">Second panel</Tabs.Content>
      <Tabs.Content value="three">Third panel</Tabs.Content>
    </Tabs.Root>
  );
}

describe('Tabs', () => {
  it('supports manual keyboard activation and tabpanel ARIA links', async () => {
    const user = userEvent.setup();
    render(<TabsFixture />);

    const firstTab = screen.getByRole('tab', { name: 'One' });
    const secondTab = screen.getByRole('tab', { name: 'Two' });
    firstTab.focus();

    await user.keyboard('{ArrowRight}');

    await waitFor(() => {
      expect(document.activeElement).toBe(secondTab);
    });
    expect(secondTab.getAttribute('aria-selected')).toBe('false');

    await user.keyboard('{Enter}');

    expect(secondTab.getAttribute('aria-selected')).toBe('true');
    const panel = screen.getByRole('tabpanel', { name: 'Two' });
    expect(panel.getAttribute('aria-labelledby')).toBe(secondTab.id);
    expect(screen.getByRole('tablist', { name: 'Settings' }).getAttribute('aria-orientation')).toBe(
      'horizontal',
    );
  });

  it('skips disabled tabs during keyboard navigation', async () => {
    const user = userEvent.setup();
    render(<TabsFixture disableSecond />);

    const firstTab = screen.getByRole('tab', { name: 'One' });
    const secondTab = screen.getByRole('tab', { name: 'Two' });
    const thirdTab = screen.getByRole('tab', { name: 'Three' });
    expect(secondTab.getAttribute('aria-disabled')).toBe('true');
    firstTab.focus();

    await user.keyboard('{ArrowRight}');

    await waitFor(() => {
      expect(document.activeElement).toBe(thirdTab);
    });
    expect(secondTab.getAttribute('aria-selected')).toBe('false');

    await user.keyboard('{Enter}');

    expect(thirdTab.getAttribute('aria-selected')).toBe('true');
  });

  it('keeps a controlled selection unchanged after reporting a request', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Tabs.Root value="one" onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Trigger value="one">One</Tabs.Trigger>
          <Tabs.Trigger value="two">Two</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="one">First panel</Tabs.Content>
        <Tabs.Content value="two">Second panel</Tabs.Content>
      </Tabs.Root>,
    );

    await user.click(screen.getByRole('tab', { name: 'Two' }));

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'two' }));
    expect(screen.getByRole('tab', { name: 'One' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')).toBe('false');
  });

  it('forwards refs and applies variant recipe classes', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = tabsRecipe({
      size: 'lg',
      variant: 'enclosed',
    }).root;

    render(
      <Tabs.Root
        ref={rootRef}
        defaultValue="one"
        size="lg"
        variant="enclosed"
        className="consumer-class"
      >
        <Tabs.List>
          <Tabs.Trigger value="one">One</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="one">First panel</Tabs.Content>
      </Tabs.Root>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
  });
});
