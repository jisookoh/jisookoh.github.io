import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Toc, tocRecipe, useToc } from './index';
import type { TocRootProps } from './index';

interface HeadingItem {
  depth: number;
  label: string;
  value: string;
}

const items: HeadingItem[] = [
  { depth: 2, label: 'Overview', value: 'toc-test-overview' },
  { depth: 3, label: 'Installation', value: 'toc-test-installation' },
];

function Contents() {
  return (
    <>
      <Toc.Content aria-label="Documentation">
        {items.map((item) => (
          <section key={item.value}>
            <h3 id={item.value}>{item.label}</h3>
            <p>Section content</p>
          </section>
        ))}
      </Toc.Content>
      <Toc.Nav>
        <Toc.Title>On this page</Toc.Title>
        <Toc.List>
          <Toc.Indicator />
          {items.map((item) => (
            <Toc.Item key={item.value} item={item}>
              <Toc.Link href={`#${item.value}`}>{item.label}</Toc.Link>
            </Toc.Item>
          ))}
        </Toc.List>
      </Toc.Nav>
    </>
  );
}

function Fixture(props: Omit<TocRootProps<HeadingItem>, 'items'>) {
  return (
    <Toc.Root items={items} {...props}>
      <Contents />
    </Toc.Root>
  );
}

describe('Toc', () => {
  it('preserves semantic navigation, links and active heading state', () => {
    render(<Fixture defaultActiveIds={['toc-test-overview']} />);
    expect(screen.getByRole('article', { name: 'Documentation' })).not.toBeNull();
    const nav = screen.getByRole('navigation', { name: 'On this page' });
    expect(nav.querySelector('ul')?.querySelectorAll('li').length).toBe(2);
    const overview = screen.getByRole('link', { name: 'Overview' });
    expect(overview.getAttribute('href')).toBe('#toc-test-overview');
    expect(overview.getAttribute('aria-current')).toBe('location');
    expect(overview.closest('li')?.getAttribute('data-first')).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Installation' }).getAttribute('aria-current')).toBeNull();
  });

  it('forwards refs, merges classes and keeps recipe props out of the DOM', () => {
    const rootRef = createRef<HTMLDivElement>();
    const linkRef = createRef<HTMLAnchorElement>();
    const item = items[0]!;
    render(
      <Toc.Root ref={rootRef} className="consumer-root" items={items} size="lg">
        <Toc.Nav>
          <Toc.Title>Contents</Toc.Title>
          <Toc.List>
            <Toc.Item item={item}>
              <Toc.Link ref={linkRef} className="consumer-link" href={`#${item.value}`}>
                {item.label}
              </Toc.Link>
            </Toc.Item>
          </Toc.List>
        </Toc.Nav>
      </Toc.Root>,
    );
    expect(rootRef.current?.className).toContain('consumer-root');
    expect(rootRef.current?.className).toContain(tocRecipe({ size: 'lg' }).root);
    expect(rootRef.current?.hasAttribute('size')).toBe(false);
    expect(linkRef.current?.className).toContain('consumer-link');
    expect(linkRef.current?.className).toContain(tocRecipe({ size: 'lg' }).link);
  });

  it('supports typed RootProvider control without dropping caller item metadata', async () => {
    const user = userEvent.setup();
    const onActiveChange = vi.fn();
    function ProviderFixture() {
      const toc = useToc({ items, onActiveChange });
      const activeLabel: string | undefined = toc.activeItems[0]?.label;
      return (
        <Toc.RootProvider value={toc} size="sm">
          <Contents />
          <Toc.Context<HeadingItem>>
            {(context) => (
              <button type="button" onClick={() => context.setActiveIds(['toc-test-installation'])}>
                Activate installation
              </button>
            )}
          </Toc.Context>
          <output aria-label="Active heading">{activeLabel ?? 'None'}</output>
        </Toc.RootProvider>
      );
    }
    render(<ProviderFixture />);
    await user.click(screen.getByRole('button', { name: 'Activate installation' }));
    await waitFor(() =>
      expect(screen.getByRole('status', { name: 'Active heading' }).textContent).toBe('Installation'),
    );
    expect(onActiveChange).toHaveBeenCalledWith({
      activeIds: ['toc-test-installation'],
      activeItems: [items[1]],
    });
    expect(screen.getByRole('link', { name: 'Installation' }).getAttribute('aria-current')).toBe('location');
  });

  it('guards compound parts outside a styled root', () => {
    expect(() => render(<Toc.List />)).toThrow(
      'Toc compound components must be used within Toc.Root or Toc.RootProvider.',
    );
  });

  it('renders and hydrates deterministic navigation without browser-only reads during SSR', async () => {
    const fixture = <Fixture defaultActiveIds={['toc-test-overview']} />;
    const markup = renderToString(fixture);
    expect(markup).toContain('href="#toc-test-overview"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const onRecoverableError = vi.fn();
    const root = hydrateRoot(container, fixture, { onRecoverableError });
    await act(async () => Promise.resolve());
    expect(onRecoverableError).not.toHaveBeenCalled();
    await act(async () => root.unmount());
    container.remove();
  });
});
