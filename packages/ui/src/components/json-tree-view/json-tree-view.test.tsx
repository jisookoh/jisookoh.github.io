import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { JsonTreeView as PublicJsonTreeView } from '@repo/ui';

import { ChevronRight } from '../../icons';
import { JsonTreeView, JsonTreeViewRoot, jsonTreeViewRecipe } from './index';
import type { JsonTreeViewRootProps } from './index';

const walletData = {
  active: true,
  metadata: {
    owner: 'Treasury',
    tags: ['cold', 'multisig'],
  },
  network: 'Ethereum',
  wallet: {
    address: '0x71C4',
    balance: 42,
  },
};

const typeExample: JsonTreeViewRootProps = {
  data: walletData,
  defaultExpandedDepth: 1,
};
void typeExample;

interface FixtureProps {
  defaultExpandedDepth?: number;
  expandedValue?: string[];
  onExpandedChange?: JsonTreeViewRootProps['onExpandedChange'];
}

function Fixture({ defaultExpandedDepth = 0, expandedValue, onExpandedChange }: FixtureProps = {}) {
  return (
    <JsonTreeView.Root
      data={walletData}
      defaultExpandedDepth={defaultExpandedDepth}
      expandedValue={expandedValue}
      onExpandedChange={onExpandedChange}
    >
      <JsonTreeView.Tree
        aria-label="Wallet JSON data"
        arrow={<ChevronRight aria-hidden />}
        indentGuide
      />
    </JsonTreeView.Root>
  );
}

describe('JsonTreeView', () => {
  it('renders readable JSON nodes and expands an uncontrolled branch', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    expect(screen.getByRole('tree', { name: 'Wallet JSON data' })).not.toBeNull();
    expect(screen.getAllByText(/Ethereum/).length).toBeGreaterThan(0);
    const branch = document.querySelector('[data-part="branch"]') as HTMLElement;
    const control = document.querySelector('[data-part="branch-control"]') as HTMLElement;
    expect(branch.getAttribute('aria-expanded')).toBe('false');
    await user.click(control);
    await waitFor(() => expect(branch.getAttribute('aria-expanded')).toBe('true'));
    expect(document.querySelector('[data-kind="key"]')).not.toBeNull();
    expect(document.querySelector('[data-type="string"]')).not.toBeNull();
  });

  it('supports tree roving focus, arrows and typeahead', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultExpandedDepth={2} />);
    const controls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-part="branch-control"]'),
    );
    controls[0]?.focus();
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).not.toBe(controls[0]);
    await user.keyboard('{Home}');
    expect(document.activeElement).toBe(controls[0]);
    await user.keyboard('w');
    expect((document.activeElement as HTMLElement).getAttribute('aria-label')).toMatch(/wallet/i);
    await user.keyboard('{ArrowRight}{ArrowLeft}');
    expect((document.activeElement as HTMLElement).getAttribute('data-scope')).toBe(
      'json-tree-view',
    );
  });

  it('keeps controlled expansion caller-owned', async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    render(<Fixture expandedValue={[]} onExpandedChange={onExpandedChange} />);
    const branch = document.querySelector('[data-part="branch"]') as HTMLElement;
    const control = document.querySelector('[data-part="branch-control"]') as HTMLElement;
    await user.click(control);
    expect(onExpandedChange).toHaveBeenCalled();
    expect(branch.getAttribute('aria-expanded')).toBe('false');
  });

  it('handles a larger deterministic object, refs, variants and public import', () => {
    const ref = createRef<HTMLDivElement>();
    const data = Object.fromEntries(
      Array.from({ length: 120 }, (_, index) => [`wallet-${index}`, { balance: index }]),
    );
    render(
      <JsonTreeViewRoot ref={ref} className="consumer" data={data} size="lg" variant="subtle">
        <JsonTreeView.Tree aria-label="Large wallet data" />
      </JsonTreeViewRoot>,
    );
    expect(ref.current?.className).toContain(
      jsonTreeViewRecipe({ size: 'lg', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(document.querySelectorAll('[role="treeitem"]').length).toBeGreaterThan(100);
    expect(PublicJsonTreeView.Root).toBe(JsonTreeView.Root);
  });

  it('SSR renders and hydrates deterministic JSON collections', async () => {
    const view = <Fixture defaultExpandedDepth={2} />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    expect(container.textContent).toContain('Treasury');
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

  it('guards styled parts outside Root', () => {
    expect(() => render(<JsonTreeView.Tree />)).toThrow(
      'JsonTreeView compound components must be used within JsonTreeView.Root or JsonTreeView.RootProvider.',
    );
  });
});
