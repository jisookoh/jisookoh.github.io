'use client';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TreeView, createTreeCollection, useTreeViewContext } from '@repo/ui/tree-view';
import { ChevronRightIcon, PlusIcon, TrashIcon } from '@repo/ui/icons';
import { useRef, useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import styles from '../../styles/tree-view';
export const Mutation = () => {
  const [collection, setCollection] = useState(initialCollection);
  const nextId = useRef(0);
  const removeNode = (props: TreeNodeProps) => {
    setCollection((previous) => previous.remove([props.indexPath]));
    showInteractionResult('Tree View', `Removed ${props.node.name}`);
  };
  const addNode = (props: TreeNodeProps) => {
    const { node, indexPath } = props;
    const id = `untitled-${++nextId.current}`;
    setCollection((previous) => {
      const currentNode = previous.at(indexPath);
      if (!currentNode || !previous.isBranchNode(currentNode)) return previous;
      const children = [{ id, name: 'untitled.tsx' }, ...(currentNode.children ?? [])];
      return previous.replace(indexPath, { ...currentNode, children });
    });
    showInteractionResult('Tree View', `Added untitled.tsx to ${node.name}`);
  };
  return (
    <TreeView.Root aria-label="파일 탐색기" collection={collection}>
      <TreeView.Tree>
        {collection.rootNode.children?.map((node, index) => (
          <TreeNode
            key={node.id}
            node={node}
            indexPath={[index]}
            onRemove={removeNode}
            onAdd={addNode}
          />
        ))}
      </TreeView.Tree>
    </TreeView.Root>
  );
};
const TreeNodeActions = (props: TreeNodeProps) => {
  const { onRemove, onAdd, node } = props;
  const tree = useTreeViewContext();
  const isBranch = tree.collection.isBranchNode(node);
  return (
    <div className={styles.ActionGroup}>
      <button
        type="button"
        aria-label={`Remove ${node.name}`}
        className={styles.Action}
        onClick={(e) => {
          e.stopPropagation();
          onRemove?.(props);
        }}
      >
        <TrashIcon aria-hidden="true" size={18} />
      </button>
      {isBranch && (
        <button
          type="button"
          aria-label={`Add file to ${node.name}`}
          className={styles.Action}
          onClick={(e) => {
            e.stopPropagation();
            onAdd?.(props);
            tree.expand([node.id]);
          }}
        >
          <PlusIcon aria-hidden="true" size={18} />
        </button>
      )}
    </div>
  );
};
interface TreeNodeProps extends TreeViewNodeProviderProps<Node> {
  onRemove?: ((props: TreeViewNodeProviderProps<Node>) => void) | undefined;
  onAdd?: ((props: TreeViewNodeProviderProps<Node>) => void) | undefined;
}
const TreeNode = (props: TreeNodeProps) => {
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
            <TreeView.BranchText>{node.name}</TreeView.BranchText>
            <TreeNodeActions {...props} />
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            <TreeView.BranchIndentGuide />
            {node.children?.map((child, index) => (
              <TreeNode
                key={child.id}
                node={child}
                indexPath={[...indexPath, index]}
                onRemove={props.onRemove}
                onAdd={props.onAdd}
              />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item>
          <TreeView.ItemText>{node.name}</TreeView.ItemText>
          <TreeNodeActions {...props} />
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
