'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { TreeView, createTreeCollection, useTreeView } from '@repo/ui/tree-view';
import { useVirtualizer, type Virtualizer } from '@tanstack/react-virtual';
import { ChevronRightIcon, FileIcon, FolderIcon } from '@repo/ui/icons';
import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import button from '../../styles/button';
import styles from '../../styles/tree-view';
interface Node {
  id: string;
  name: string;
  children?: Node[];
}
function generateLargeTree(): Node {
  const folders: Node[] = [];
  for (let i = 0; i < 50; i++) {
    const children: Node[] = [];
    for (let j = 0; j < 20; j++) {
      children.push({ id: `folder-${i}/file-${i}-${j}.ts`, name: `file-${i}-${j}.ts` });
    }
    folders.push({ id: `folder-${i}`, name: `folder-${i}`, children });
  }
  return {
    id: 'ROOT',
    name: '',
    children: folders,
  };
}
const collection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: generateLargeTree(),
});
const ROW_HEIGHT = 32;
export const Virtualized = () => {
  const treeRef = useRef<HTMLDivElement | null>(null);
  const virtualizerRef = useRef<Virtualizer<HTMLDivElement, Element> | null>(null);
  const tree = useTreeView({
    collection,
    scrollToIndexFn(details) {
      flushSync(() => {
        virtualizerRef.current?.scrollToIndex(details.index, { align: 'auto' });
      });
    },
  });
  const visibleNodes = tree.getVisibleNodes();
  const virtualizer = useVirtualizer({
    count: visibleNodes.length,
    getScrollElement: () => treeRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10,
  });
  virtualizerRef.current = virtualizer;
  return (
    <TreeView.RootProvider aria-label="파일 탐색기" value={tree}>
      <TreeView.Label>
        가상화 트리 ({visibleNodes.length} 개 항목 표시)
      </TreeView.Label>
      <div className="hstack">
        <button type="button" className={button.Root} onClick={() => tree.collapse()}>
          모두 접기
        </button>
        <button type="button" className={button.Root} onClick={() => tree.expand()}>
          모두 펼치기
        </button>
      </div>
      <TreeView.Tree
        ref={treeRef}
        className={cx(
          styles.Tree,
          css({
            height: '[400]',
            overflow: '[auto]',
          } as SystemStyleObject),
        )}
      >
        <div
          className={css({
            width: '[100%]',
            position: '[relative]',
            minHeight: 'var(--tree-height)',
          } as SystemStyleObject)}
          style={
            {
              '--tree-height': `${virtualizer.getTotalSize()}px`,
            } as CSSProperties
          }
        >
          {virtualizer.getVirtualItems().map((virtualItem) => {
            const visibleNode = visibleNodes[virtualItem.index];
            if (!visibleNode) return null;
            const { node, indexPath } = visibleNode;
            const nodeState = tree.getNodeState({ node, indexPath });
            return (
              <div
                key={node.id}
                data-index={virtualItem.index}
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  tree.focus(node.id);
                }}
                className={css({
                  position: '[absolute]',
                  top: '[0]',
                  left: '[0]',
                  width: '[100%]',
                  height: 'var(--row-height)',
                  transform: '[translateY(var(--row-offset))]',
                } as SystemStyleObject)}
                style={
                  {
                    '--row-height': `${virtualItem.size}px`,
                    '--row-offset': `${virtualItem.start}px`,
                  } as CSSProperties
                }
              >
                <TreeView.NodeProvider node={node} indexPath={indexPath}>
                  {nodeState.isBranch ? (
                    <TreeView.BranchControl
                      className={cx(
                        styles.BranchControl,
                        css({ paddingInlineStart: 'var(--tree-indent)' }),
                      )}
                      style={{ '--tree-indent': `${nodeState.depth * 22}px` } as CSSProperties}
                    >
                      <TreeView.BranchIndicator>
                        <ChevronRightIcon aria-hidden="true" size={18} />
                      </TreeView.BranchIndicator>
                      <TreeView.BranchText>
                        <FolderIcon aria-hidden="true" size={18} /> {node.name}
                      </TreeView.BranchText>
                    </TreeView.BranchControl>
                  ) : (
                    <TreeView.Item
                      className={cx(styles.Item, css({ paddingInlineStart: 'var(--tree-indent)' }))}
                      style={{ '--tree-indent': `${nodeState.depth * 22}px` } as CSSProperties}
                    >
                      <TreeView.ItemText>
                        <FileIcon aria-hidden="true" size={18} /> {node.name}
                      </TreeView.ItemText>
                    </TreeView.Item>
                  )}
                </TreeView.NodeProvider>
              </div>
            );
          })}
        </div>
      </TreeView.Tree>
    </TreeView.RootProvider>
  );
};
