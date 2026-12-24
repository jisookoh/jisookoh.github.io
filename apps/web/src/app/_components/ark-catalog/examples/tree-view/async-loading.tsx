'use client';
import type { TreeView as ArkTreeView } from '@ark-ui/react/tree-view';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TreeView, createTreeCollection, useTreeViewNodeContext } from '@repo/ui/tree-view';
import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon, LoaderIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/tree-view';
// mock api result
const response: Record<string, Node[]> = {
  node_modules: [
    { id: 'zag-js', name: 'zag-js' },
    { id: 'pandacss', name: 'panda' },
    { id: '@types', name: '@types', childrenCount: 2 },
  ],
  'node_modules/@types': [
    { id: 'react', name: 'react' },
    { id: 'react-dom', name: 'react-dom' },
  ],
  src: [
    { id: 'app.tsx', name: 'app.tsx' },
    { id: 'index.ts', name: 'index.ts' },
  ],
};
// function to load children of a node
function loadChildren(details: ArkTreeView.LoadChildrenDetails<Node>): Promise<Node[]> {
  const value = details.valuePath.join('/');
  return new Promise((resolve, reject) => {
    if (details.signal.aborted) {
      reject(new DOMException('Loading cancelled', 'AbortError'));
      return;
    }
    const cancel = () => {
      clearTimeout(timeout);
      reject(new DOMException('Loading cancelled', 'AbortError'));
    };
    const timeout = setTimeout(() => {
      details.signal.removeEventListener('abort', cancel);
      resolve(response[value] ?? []);
    }, 500);
    details.signal.addEventListener('abort', cancel, { once: true });
  });
}
export const AsyncLoading = () => {
  const [collection, setCollection] = useState(initialCollection);
  return (
    <TreeView.Root
      aria-label="파일 탐색기"
      collection={collection}
      loadChildren={loadChildren}
      onLoadChildrenComplete={(e) => setCollection(e.collection)}
    >
      <TreeView.Label>트리</TreeView.Label>
      <TreeView.Tree>
        {collection.rootNode.children?.map((node, index) => (
          <TreeNode key={node.id} node={node} indexPath={[index]} />
        ))}
      </TreeView.Tree>
    </TreeView.Root>
  );
};
function TreeBranchIcon() {
  const nodeState = useTreeViewNodeContext();
  if (nodeState.loading)
    return <LoaderIcon aria-hidden="true" size={18} className={styles.Loader} />;
  return nodeState.expanded ? (
    <FolderOpenIcon aria-hidden="true" size={18} />
  ) : (
    <FolderIcon aria-hidden="true" size={18} />
  );
}
const TreeNode = (props: TreeViewNodeProviderProps<Node>) => {
  const { node, indexPath } = props;
  return (
    <TreeView.NodeProvider key={node.id} node={node} indexPath={indexPath}>
      {node.children || node.childrenCount ? (
        <TreeView.Branch>
          <TreeView.BranchControl>
            <TreeView.BranchIndicator>
              <ChevronRightIcon aria-hidden="true" size={18} />
            </TreeView.BranchIndicator>
            <TreeView.BranchText>
              <TreeBranchIcon /> {node.name}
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
  childrenCount?: number;
}
const initialCollection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      { id: 'node_modules', name: 'node_modules', childrenCount: 3 },
      { id: 'src', name: 'src', childrenCount: 2 },
      { id: 'panda.config', name: 'panda.config.ts' },
      { id: 'package.json', name: 'package.json' },
      { id: 'renovate.json', name: 'renovate.json' },
      { id: 'readme.md', name: 'README.md' },
    ],
  },
});
