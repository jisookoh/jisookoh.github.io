import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { TreeView as PublicTreeView } from '@repo/ui';

import { Check, ChevronRight, Circle, Minus, Square } from '../../icons';
import { createTreeCollection, TreeView, TreeViewRoot, treeViewRecipe } from './index';

interface FileNode {
  children?: FileNode[] | undefined;
  disabled?: boolean | undefined;
  id: string;
  kind: 'folder' | 'file';
  label: string;
}

const rootNode: FileNode = {
  id: 'root',
  kind: 'folder',
  label: 'Files',
  children: [
    {
      id: 'wallets',
      kind: 'folder',
      label: 'Wallets',
      children: [
        { id: 'primary', kind: 'file', label: 'Primary wallet' },
        { id: 'treasury', kind: 'file', label: 'Treasury wallet' },
      ],
    },
    { id: 'settings', kind: 'file', label: 'Settings' },
    { id: 'disabled', kind: 'file', label: 'Disabled file', disabled: true },
  ],
};

const collection = createTreeCollection<FileNode>({
  rootNode,
  isNodeDisabled: (node) => Boolean(node.disabled),
  nodeToChildren: (node) => node.children ?? [],
  nodeToString: (node) => node.label,
  nodeToValue: (node) => node.id,
});

function Node({ indexPath, node }: { indexPath: number[]; node: FileNode }) {
  const children = collection.getNodeChildren(node);
  return (
    <TreeView.NodeProvider indexPath={indexPath} node={node}>
      {children.length > 0 ? (
        <TreeView.Branch>
          <TreeView.BranchControl>
            <TreeView.NodeCheckbox>
              <TreeView.NodeCheckboxIndicator
                fallback={<Square aria-hidden />}
                indeterminate={<Minus aria-hidden />}
              >
                <Check aria-hidden />
              </TreeView.NodeCheckboxIndicator>
            </TreeView.NodeCheckbox>
            <TreeView.BranchTrigger>
              <TreeView.BranchIndicator>
                <ChevronRight aria-hidden />
              </TreeView.BranchIndicator>
            </TreeView.BranchTrigger>
            <TreeView.BranchText>{node.label}</TreeView.BranchText>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            <TreeView.BranchIndentGuide />
            {children.map((child, index) => (
              <Node key={child.id} node={child} indexPath={[...indexPath, index]} />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item>
          <TreeView.NodeCheckbox>
            <TreeView.NodeCheckboxIndicator fallback={<Square aria-hidden />}>
              <Check aria-hidden />
            </TreeView.NodeCheckboxIndicator>
          </TreeView.NodeCheckbox>
          <TreeView.ItemIndicator>
            <Circle aria-hidden />
          </TreeView.ItemIndicator>
          <TreeView.ItemText>{node.label}</TreeView.ItemText>
          <TreeView.NodeRenameInput />
        </TreeView.Item>
      )}
    </TreeView.NodeProvider>
  );
}

interface FixtureProps {
  defaultExpandedValue?: string[];
  defaultSelectedValue?: string[];
  onSelectionChange?: React.ComponentProps<typeof TreeView.Root<FileNode>>['onSelectionChange'];
  selectedValue?: string[];
}

function Fixture(props: FixtureProps) {
  return (
    <TreeView.Root
      collection={collection}
      defaultCheckedValue={[]}
      selectionMode="single"
      {...props}
    >
      <TreeView.Label>Workspace files</TreeView.Label>
      <TreeView.Tree>
        {collection.getNodeChildren(rootNode).map((node, index) => (
          <Node key={node.id} node={node} indexPath={[index]} />
        ))}
      </TreeView.Tree>
    </TreeView.Root>
  );
}

describe('TreeView', () => {
  it('expands branches and exposes tree/treeitem ARIA state', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const tree = screen.getByRole('tree', { name: 'Workspace files' });
    const wallets = document.querySelector(
      '[data-part="branch"][data-value="wallets"]',
    ) as HTMLElement;
    const walletsTrigger = document.querySelector(
      '[data-part="branch-trigger"][data-value="wallets"]',
    ) as HTMLElement;
    expect(tree).not.toBeNull();
    expect(wallets.getAttribute('aria-expanded')).toBe('false');
    await user.click(walletsTrigger);
    await waitFor(() => expect(wallets.getAttribute('aria-expanded')).toBe('true'));
    expect(document.querySelector('[data-part="item"][data-value="primary"]')).not.toBeNull();
  });

  it('supports roving keyboard focus, typeahead and branch navigation', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultExpandedValue={['wallets']} />);
    const wallets = document.querySelector(
      '[data-part="branch-control"][data-value="wallets"]',
    ) as HTMLElement;
    wallets.focus();
    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(
      document.querySelector('[data-part="item"][data-value="primary"]'),
    );
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(
      document.querySelector('[data-part="item"][data-value="treasury"]'),
    );
    await user.keyboard('p');
    expect(document.activeElement).toBe(
      document.querySelector('[data-part="item"][data-value="primary"]'),
    );
    await user.keyboard('{ArrowLeft}');
    expect(document.activeElement).toBe(wallets);
  });

  it('keeps controlled selection caller-owned and infers custom nodes', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn((details) => {
      const kind: FileNode['kind'] | undefined = details.selectedNodes[0]?.kind;
      void kind;
    });
    render(
      <Fixture
        defaultExpandedValue={['wallets']}
        selectedValue={['settings']}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(
      document.querySelector('[data-part="item"][data-value="disabled"]') as HTMLElement,
    );
    expect(onSelectionChange).not.toHaveBeenCalled();
    const settings = document.querySelector(
      '[data-part="item"][data-value="settings"]',
    ) as HTMLElement;
    await user.click(
      document.querySelector('[data-part="item"][data-value="primary"]') as HTMLElement,
    );
    expect(onSelectionChange).toHaveBeenCalled();
    expect(settings.getAttribute('aria-selected')).toBe('true');
  });

  it('supports checkbox state, ref forwarding, variants and public import', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <TreeViewRoot
        ref={ref}
        collection={collection}
        size="lg"
        variant="subtle"
        className="consumer"
      >
        <TreeView.Label>Workspace files</TreeView.Label>
        <TreeView.Tree>
          <Node node={rootNode.children?.[1] as FileNode} indexPath={[1]} />
        </TreeView.Tree>
      </TreeViewRoot>,
    );
    await user.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox').getAttribute('aria-checked')).toBe('true');
    expect(ref.current?.className).toContain(
      treeViewRecipe({ size: 'lg', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicTreeView.Root).toBe(TreeView.Root);
  });

  it('guards styled context and hydrates deterministic collections', async () => {
    expect(() => render(<TreeView.Tree />)).toThrow(
      'TreeView compound components must be used within TreeView.Root or TreeView.RootProvider.',
    );
    const markup = renderToString(<Fixture defaultExpandedValue={['wallets']} />);
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, <Fixture defaultExpandedValue={['wallets']} />);
    await act(async () => Promise.resolve());
    await waitFor(() =>
      expect(
        errors.some((args) =>
          args.some(
            (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
          ),
        ),
      ).toBe(false),
    );
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });
});
