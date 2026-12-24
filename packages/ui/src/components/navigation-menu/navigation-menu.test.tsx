import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { NavigationMenu as PublicNavigationMenu } from '@repo/ui';
import type {
  NavigationMenuItemProps as PublicNavigationMenuItemProps,
  NavigationMenuRootProps as PublicNavigationMenuRootProps,
} from '@repo/ui';

import { ChevronDown } from '../../icons';
import { NavigationMenu, NavigationMenuRoot, navigationMenuRecipe } from './index';
import type {
  NavigationMenuItemProps,
  NavigationMenuRootProps,
  NavigationMenuViewportPositionerProps,
} from './index';

const rootTypeExample: NavigationMenuRootProps = {
  defaultValue: 'products',
  orientation: 'horizontal',
};
const itemTypeExample: NavigationMenuItemProps = { value: 'products' };
const positioningTypeExample: NavigationMenuViewportPositionerProps = { align: 'end' };
const publicRootTypeExample: PublicNavigationMenuRootProps = { defaultValue: 'products' };
const publicItemTypeExample: PublicNavigationMenuItemProps = { value: 'products' };
void rootTypeExample;
void itemTypeExample;
void positioningTypeExample;
void publicRootTypeExample;
void publicItemTypeExample;

function makeVisible(element: HTMLElement) {
  Object.defineProperty(element, 'offsetWidth', {
    configurable: true,
    value: 1,
  });
}

async function waitForDismissableLayer() {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}

interface NavigationMenuFixtureProps {
  defaultValue?: string;
  disabledCompany?: boolean;
  onValueChange?: NavigationMenuRootProps['onValueChange'];
  portalContainer?: RefObject<HTMLElement | null>;
  value?: string;
}

function NavigationMenuFixture({
  defaultValue,
  disabledCompany = false,
  onValueChange,
  portalContainer,
  value,
}: NavigationMenuFixtureProps) {
  const viewport = (
    <NavigationMenu.ViewportPositioner align="end" data-testid="viewport-positioner">
      <NavigationMenu.Viewport>
        <NavigationMenu.Arrow />
      </NavigationMenu.Viewport>
    </NavigationMenu.ViewportPositioner>
  );

  return (
    <NavigationMenu.Root
      closeDelay={0}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      openDelay={0}
      translations={{ rootLabel: 'Primary navigation' }}
      value={value}
    >
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>
            Products
            <NavigationMenu.ItemIndicator>
              <ChevronDown aria-hidden />
            </NavigationMenu.ItemIndicator>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/products/overview">Product overview</NavigationMenu.Link>
            <NavigationMenu.Link href="/products/pricing">Pricing</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="company" disabled={disabledCompany}>
          <NavigationMenu.Trigger>Company</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/company/about">About</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="support">
          <NavigationMenu.Link href="/support" current>
            Support
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Indicator />
      </NavigationMenu.List>

      {portalContainer ? (
        <NavigationMenu.Portal container={portalContainer}>{viewport}</NavigationMenu.Portal>
      ) : (
        viewport
      )}
    </NavigationMenu.Root>
  );
}

describe('NavigationMenu', () => {
  it('opens uncontrolled content and preserves trigger/content ARIA relationships', async () => {
    const user = userEvent.setup();
    render(<NavigationMenuFixture />);

    const root = screen.getByRole('navigation', { name: 'Primary navigation' });
    const trigger = screen.getByRole('button', { name: 'Products' });

    expect(root.getAttribute('data-orientation')).toBe('horizontal');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    await user.click(trigger);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const content = screen.getByText('Product overview').closest('[data-part="content"]');
    expect(content?.getAttribute('aria-labelledby')).toBe(trigger.id);
    expect(trigger.getAttribute('aria-controls')).toBe(content?.id);
    expect(screen.getByRole('link', { name: 'Support' }).getAttribute('aria-current')).toBe('page');
  });

  it('keeps controlled state caller-owned while reporting value changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<NavigationMenuFixture value="products" onValueChange={onValueChange} />);

    const productsTrigger = screen.getByRole('button', { name: 'Products' });
    const companyTrigger = screen.getByRole('button', { name: 'Company' });

    await user.click(companyTrigger);

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'company' }));
    expect(productsTrigger.getAttribute('aria-expanded')).toBe('true');
    expect(companyTrigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('supports directional focus and Home/End without inventing unsupported typeahead', async () => {
    const user = userEvent.setup();
    render(<NavigationMenuFixture />);

    const productsTrigger = screen.getByRole('button', { name: 'Products' });
    const companyTrigger = screen.getByRole('button', { name: 'Company' });
    const supportLink = screen.getByRole('link', { name: 'Support' });
    productsTrigger.focus();

    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(companyTrigger);

    await user.keyboard('{End}');
    expect(document.activeElement).toBe(supportLink);

    await user.keyboard('{Home}');
    expect(document.activeElement).toBe(productsTrigger);

    await user.keyboard('s');
    expect(document.activeElement).toBe(productsTrigger);
  });

  it('skips disabled items during navigation and exposes disabled state', async () => {
    const user = userEvent.setup();
    render(<NavigationMenuFixture disabledCompany />);

    const productsTrigger = screen.getByRole('button', { name: 'Products' });
    const companyTrigger = screen.getByRole('button', { name: 'Company' });
    const supportLink = screen.getByRole('link', { name: 'Support' });

    expect(companyTrigger.hasAttribute('disabled')).toBe(true);
    expect(companyTrigger.hasAttribute('data-disabled')).toBe(true);
    productsTrigger.focus();
    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(supportLink);
  });

  it('moves focus into content and restores it to the trigger on Escape', async () => {
    const user = userEvent.setup();
    render(<NavigationMenuFixture />);

    const trigger = screen.getByRole('button', { name: 'Products' });
    await user.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    await waitFor(() => {
      expect(
        screen.getByRole('link', { name: 'Product overview' }).closest('[data-part="viewport"]'),
      ).not.toBeNull();
    });
    const overviewLink = screen.getByRole('link', { name: 'Product overview' });
    makeVisible(overviewLink);
    makeVisible(screen.getByRole('link', { name: 'Pricing' }));
    await waitForDismissableLayer();
    trigger.focus();
    await user.keyboard('{ArrowDown}');

    await waitFor(() => {
      expect(document.activeElement).toBe(overviewLink);
    });

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('dismisses on an outside interaction', async () => {
    const user = userEvent.setup();
    render(
      <>
        <NavigationMenuFixture />
        <button type="button">Outside</button>
      </>,
    );

    const trigger = screen.getByRole('button', { name: 'Products' });
    await user.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    await waitForDismissableLayer();
    const outside = screen.getByRole('button', { name: 'Outside' });
    fireEvent.pointerDown(outside, {
      clientX: 500,
      clientY: 500,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(outside, {
      clientX: 500,
      clientY: 500,
      pointerType: 'mouse',
    });
    fireEvent.focusIn(outside);

    await waitFor(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
    });
  });

  it('supports a custom portal container and Ark viewport alignment', async () => {
    const portalContainer = document.createElement('div');
    portalContainer.dataset.testid = 'custom-portal';
    document.body.append(portalContainer);
    const portalRef = { current: portalContainer };

    render(<NavigationMenuFixture defaultValue="products" portalContainer={portalRef} />);

    await waitFor(() => {
      expect(portalContainer.contains(screen.getByTestId('viewport-positioner'))).toBe(true);
    });
    expect(screen.getByTestId('viewport-positioner').getAttribute('data-align')).toBe('end');

    portalContainer.remove();
  });

  it('forwards refs, merges classes and exposes static recipe variants publicly', () => {
    const rootRef = createRef<HTMLElement>();
    const expectedClass = navigationMenuRecipe({
      size: 'lg',
      variant: 'subtle',
    }).root;

    render(
      <NavigationMenuRoot ref={rootRef} size="lg" variant="subtle" className="consumer-class" />,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLElement);
    expect(rootRef.current?.tagName).toBe('NAV');
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicNavigationMenu.Root).toBe(NavigationMenu.Root);
  });

  it('preserves consumer-provided invalid and read-only ARIA state', () => {
    render(
      <NavigationMenu.Root aria-invalid="true">
        <NavigationMenu.List>
          <NavigationMenu.Item value="readonly">
            <NavigationMenu.Trigger aria-readonly="true">
              Read-only destination
            </NavigationMenu.Trigger>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    );

    expect(screen.getByRole('navigation').getAttribute('aria-invalid')).toBe('true');
    expect(
      screen.getByRole('button', { name: 'Read-only destination' }).getAttribute('aria-readonly'),
    ).toBe('true');
  });

  it('renders on the server and hydrates without ID mismatches', async () => {
    const markup = renderToString(<NavigationMenuFixture defaultValue="products" />);
    expect(markup).toContain('data-scope="navigation-menu"');

    const hydrationContainer = document.createElement('div');
    hydrationContainer.innerHTML = markup;
    document.body.append(hydrationContainer);
    const hydrationErrors: unknown[][] = [];
    const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      hydrationErrors.push(args);
    });

    const root = hydrateRoot(hydrationContainer, <NavigationMenuFixture defaultValue="products" />);

    await act(async () => {
      await Promise.resolve();
    });

    expect(
      hydrationErrors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);

    await act(async () => {
      root.unmount();
    });
    consoleError.mockRestore();
    hydrationContainer.remove();
  });

  it('throws a clear error when a styled part is outside Root', () => {
    expect(() => render(<NavigationMenu.Content value="orphan" />)).toThrow(
      'NavigationMenu compound components must be used within NavigationMenu.Root or NavigationMenu.RootProvider.',
    );
  });
});
