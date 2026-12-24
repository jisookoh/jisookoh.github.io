'use client';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { useFilter } from '@ark-ui/react/locale';
import { TreeView, createTreeCollection, useTreeViewContext } from '@repo/ui/tree-view';
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from '@repo/ui/icons';
import { useState } from 'react';
import fieldStyles from '../../styles/field';
export const Filtering = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const [collection, setCollection] = useState(initialCollection);
  const filter = (value: string) => {
    const filtered =
      value.length > 0
        ? initialCollection.filter((node) => contains(node.name, value))
        : initialCollection;
    setCollection(filtered);
  };
  return (
    <div
      className={cx(
        'stack',
        css({
          maxWidth: '[20rem]',
        } as SystemStyleObject),
      )}
    >
      <input
        aria-label="트리 항목 필터"
        className={fieldStyles.Input}
        placeholder="검색"
        onChange={(e) => filter(e.target.value)}
      />
      <TreeView.Root aria-label="파일 탐색기" collection={collection}>
        <TreeView.Tree>
          {collection.rootNode.children?.map((node, index) => (
            <TreeNode key={node.id} node={node} indexPath={[index]} />
          ))}
        </TreeView.Tree>
      </TreeView.Root>
    </div>
  );
};
const TreeNode = (props: TreeViewNodeProviderProps<Node>) => {
  const { node, indexPath } = props;
  const tree = useTreeViewContext();
  const nodeState = tree.getNodeState(props);
  return (
    <TreeView.NodeProvider key={node.id} node={node} indexPath={indexPath}>
      {nodeState.isBranch ? (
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
              )}{' '}
              {node.name}
            </TreeView.BranchText>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            <TreeView.BranchIndentGuide />
            {node.children?.map((child, index) => (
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
      )}
    </TreeView.NodeProvider>
  );
};
interface Node {
  id: string;
  name: string;
  children?: Node[];
}
const initialCollection = createTreeCollection<Node>({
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
