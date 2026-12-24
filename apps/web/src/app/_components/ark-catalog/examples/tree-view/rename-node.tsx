'use client';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TreeView, createTreeCollection } from '@repo/ui/tree-view';
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const RenameNode = () => {
  const [collection, setCollection] = useState(initialCollection);
  return (
    <TreeView.Root
      aria-label="파일 탐색기"
      collection={collection}
      canRename={() => true}
      onRenameComplete={(details) => {
        setCollection((prev) => {
          const node = prev.at(details.indexPath);
          if (!node) return prev;
          return prev.replace(details.indexPath, { ...node, name: details.label });
        });
      }}
    >
      <TreeView.Label>트리 (F2로 이름 변경)</TreeView.Label>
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
                {nodeState.renaming ? (
                  <TreeView.NodeRenameInput />
                ) : (
                  <TreeView.BranchText>
                    {nodeState.expanded ? (
                      <FolderOpenIcon aria-hidden="true" size={18} />
                    ) : (
                      <FolderIcon aria-hidden="true" size={18} />
                    )}
                    {node.name}
                  </TreeView.BranchText>
                )}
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
              <FileIcon aria-hidden="true" size={18} />
              {nodeState.renaming ? (
                <TreeView.NodeRenameInput />
              ) : (
                <TreeView.ItemText>{node.name}</TreeView.ItemText>
              )}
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
