'use client';
import type { TreeViewNodeProviderProps } from '@repo/ui/tree-view';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toc, useTocContext } from '@repo/ui/toc';
import { TreeView, createTreeCollection } from '@repo/ui/tree-view';
import { ChevronRightIcon } from '@repo/ui/icons';
import { useId, useMemo, useState, useRef } from 'react';
import tocStyles from '../../styles/toc';
type TocNode = {
  id: string;
  name: string;
  depth: number;
  lines: number;
  children?: TocNode[] | undefined;
};
const baseSections: TocNode[] = [
  {
    id: '09-guides',
    name: 'Guides',
    depth: 2,
    lines: 10,
    children: [
      { id: '09-quick-start', name: 'Quick Start', depth: 3, lines: 6 },
      { id: '09-manual-setup', name: 'Manual Setup', depth: 3, lines: 5 },
    ],
  },
  {
    id: '09-core-concepts',
    name: 'Core Concepts',
    depth: 2,
    lines: 9,
    children: [
      { id: '09-toc-props', name: 'Props', depth: 3, lines: 7 },
      { id: '09-toc-events', name: 'Events', depth: 3, lines: 6 },
      { id: '09-toc-context', name: 'Context', depth: 3, lines: 8 },
    ],
  },
  {
    id: '09-advanced',
    name: 'Advanced',
    depth: 2,
    lines: 11,
    children: [
      { id: '09-root-api', name: 'Root Provider', depth: 3, lines: 7 },
      { id: '09-custom-rendering', name: 'Custom Rendering', depth: 3, lines: 6 },
    ],
  },
];
const TocTreeNode = ({ node, indexPath }: TreeViewNodeProviderProps<TocNode>) => {
  const toc = useTocContext();
  return (
    <TreeView.NodeProvider node={node} indexPath={indexPath}>
      {node.children ? (
        <TreeView.Branch>
          <TreeView.BranchControl>
            <TreeView.BranchIndicator>
              <ChevronRightIcon aria-hidden="true" size={18} />
            </TreeView.BranchIndicator>
            <TreeView.BranchText>
              <a
                className={tocStyles.TreeLink}
                {...toc.getLinkProps({ item: { value: node.id, depth: node.depth } })}
              >
                {node.name}
              </a>
            </TreeView.BranchText>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            <TreeView.BranchIndentGuide />
            {node.children.map((child, index) => (
              <TocTreeNode key={child.id} node={child} indexPath={[...indexPath, index]} />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item>
          <TreeView.ItemText>
            <a
              className={tocStyles.TreeLink}
              {...toc.getLinkProps({ item: { value: node.id, depth: node.depth } })}
            >
              {node.name}
            </a>
          </TreeView.ItemText>
        </TreeView.Item>
      )}
    </TreeView.NodeProvider>
  );
};
export const WithTreeView = () => {
  const instanceId = useId();
  const sections = useMemo(
    () =>
      baseSections.map((section) => ({
        ...section,
        id: instanceId + '-' + section.id,
        children: section.children?.map((child) => ({ ...child, id: instanceId + '-' + child.id })),
      })),
    [instanceId],
  );
  const collection = useMemo(
    () =>
      createTreeCollection<TocNode>({
        nodeToValue: (node) => node.id,
        nodeToString: (node) => node.name,
        rootNode: { id: 'ROOT', name: '', depth: 0, lines: 0, children: sections },
      }),
    [sections],
  );
  const allItems = useMemo(
    () =>
      sections.flatMap((section) => [
        { value: section.id, depth: section.depth },
        ...(section.children ?? []).map((child) => ({ value: child.id, depth: child.depth })),
      ]),
    [sections],
  );
  const [expandedValue, setExpandedValue] = useState<string[]>([]);
  const contentRef = useRef<HTMLElement | null>(null);
  return (
    <Toc.Root
      items={allItems}
      scrollEl={() => contentRef.current}
      onActiveChange={({ activeItems }) => {
        const activeIds = new Set(activeItems.map((i) => i.value));
        const next = sections
          .filter(
            (section) =>
              activeIds.has(section.id) ||
              (section.children ?? []).some((child) => activeIds.has(child.id)),
          )
          .map((s) => s.id);
        setExpandedValue((previous) =>
          previous.length === next.length && previous.every((id, index) => id === next[index])
            ? previous
            : next,
        );
      }}
    >
      <Toc.Content
        aria-label="스크롤 가능한 문서 미리보기"
        tabIndex={0}
        ref={contentRef}
      >
        {sections.map((section) => (
          <section key={section.id}>
            <h2 id={section.id} className={tocStyles.Heading} data-depth={section.depth}>
              {section.name}
            </h2>
            <div className={tocStyles.DummyText}>
              {Array.from({ length: section.lines ?? 5 }, (_, i) => (
                <div key={i} className={tocStyles.DummyLine} />
              ))}
            </div>
            {section.children?.map((child) => (
              <div key={child.id}>
                <h3 id={child.id} className={tocStyles.Heading} data-depth={child.depth}>
                  {child.name}
                </h3>
                <div className={tocStyles.DummyText}>
                  {Array.from({ length: child.lines ?? 3 }, (_, i) => (
                    <div key={i} className={tocStyles.DummyLine} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </Toc.Content>

      <Toc.Nav>
        <Toc.Title>이 페이지의 목차</Toc.Title>
        <TreeView.Root
          aria-label="페이지 목차 트리"
          collection={collection}
          expandedValue={expandedValue}
          onExpandedChange={({ expandedValue: next }) => setExpandedValue(next)}
        >
          <TreeView.Tree>
            {sections.map((node, index) => (
              <TocTreeNode key={node.id} node={node} indexPath={[index]} />
            ))}
          </TreeView.Tree>
        </TreeView.Root>
      </Toc.Nav>
    </Toc.Root>
  );
};
