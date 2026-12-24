'use client';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TreeView, createTreeCollection, useTreeViewContext } from '@repo/ui/tree-view';
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from '@repo/ui/icons';
import { useMemo } from 'react';
import button from '../../styles/button';
const ExpandCollapseButtons = () => {
  const tree = useTreeViewContext();
  const branchValues = useMemo(() => tree.collection.getBranchValues(), [tree.collection]);
  const isAllExpanded = useMemo(
    () => branchValues.every((value) => tree.expandedValue.includes(value)),
    [tree.expandedValue, branchValues],
  );
  return (
    <div className="hstack">
      {isAllExpanded ? (
        <button type="button" className={button.Root} onClick={() => tree.collapse()}>
          모두 접기
        </button>
      ) : (
        <button type="button" className={button.Root} onClick={() => tree.expand()}>
          모두 펼치기
        </button>
      )}
    </div>
  );
};
export const ExpandCollapseAll = () => {
  return (
    <TreeView.Root
      aria-label="파일 탐색기"
      collection={collection}
      data-animate="false"
    >
      <ExpandCollapseButtons />
      <TreeView.Tree>
        {collection.rootNode.children?.map((node, index) => (
          <TreeNode key={node.id} node={node} indexPath={[index]} />
        ))}
      </TreeView.Tree>
    </TreeView.Root>
  );
};
const TreeNode = (props: TreeViewNodeProviderProps<Node>) => {
  const { node, indexPath } = props;
  return (
    <TreeView.NodeProvider key={node.id} node={node} indexPath={indexPath}>
      <TreeView.NodeContext>
        {(nodeState) =>
          node.children ? (
            <TreeView.Branch>
              <TreeView.BranchControl>
                <TreeView.BranchIndicator>
                  <ChevronRightIcon aria-hidden="true" size={18} />
                </TreeView.BranchIndicator>
                <TreeView.BranchText>
                  {nodeState.expanded ? (
                    <FolderOpenIcon aria-hidden="true" size={18} />
                  ) : (
                    <FolderIcon aria-hidden="true" size={18} />
                  )}
                  {node.name}
                </TreeView.BranchText>
              </TreeView.BranchControl>
              <TreeView.BranchContent>
                <TreeView.BranchIndentGuide />
                {node.children.map((child, index) => (
                  <TreeNode key={child.id} node={child} indexPath={[...indexPath, index]} />
                ))}
              </TreeView.BranchContent>
            </TreeView.Branch>
          ) : (
            <TreeView.Item>
              <TreeView.ItemText>
                <FileIcon aria-hidden="true" size={18} />
                {node.name}
              </TreeView.ItemText>
            </TreeView.Item>
          )
        }
      </TreeView.NodeContext>
    </TreeView.NodeProvider>
  );
};
interface Node {
  id: string;
  name: string;
  children?: Node[];
}
const collection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'node_modules',
        name: 'node_modules',
        children: [
          { id: 'node_modules/zag-js', name: 'zag-js' },
          { id: 'node_modules/pandacss', name: 'panda' },
          {
            id: 'node_modules/@types',
            name: '@types',
            children: [
              { id: 'node_modules/@types/react', name: 'react' },
              { id: 'node_modules/@types/react-dom', name: 'react-dom' },
            ],
          },
        ],
      },
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'src/app.tsx', name: 'app.tsx' },
          { id: 'src/index.ts', name: 'index.ts' },
        ],
      },
      { id: 'panda.config', name: 'panda.config.ts' },
      { id: 'package.json', name: 'package.json' },
      { id: 'renovate.json', name: 'renovate.json' },
      { id: 'readme.md', name: 'README.md' },
    ],
  },
});
