'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tooltip } from '@repo/ui/tooltip';
import { BoldIcon, ItalicIcon, UnderlineIcon, StrikethroughIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/tooltip';
interface Tool {
  id: string;
  label: string;
  shortcut: string;
  icon: React.ElementType;
}
const tools: Tool[] = [
  { id: 'bold', label: '굵게', shortcut: '⌘+B', icon: BoldIcon },
  { id: 'italic', label: '기울임꼴', shortcut: '⌘+I', icon: ItalicIcon },
  { id: 'underline', label: '밑줄', shortcut: '⌘+U', icon: UnderlineIcon },
  { id: 'strikethrough', label: '취소선', shortcut: '⌘+⇧+X', icon: StrikethroughIcon },
];
export const MultipleTriggers = () => {
  const [activeTool, setActiveTool] = useState<Tool | null>(null);
  return (
    <Tooltip.Root
      onTriggerValueChange={(e) => {
        setActiveTool(tools.find((t) => t.id === e.value) ?? null);
      }}
    >
      <div className={styles.Toolbar}>
        {tools.map((tool) => (
          <Tooltip.Trigger
            aria-label={tool.label}
            key={tool.id}
            value={tool.id}
          >
            <tool.icon />
          </Tooltip.Trigger>
        ))}
      </div>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>
            {activeTool && (
              <>
                {activeTool.label} <span className={styles.Shortcut}>{activeTool.shortcut}</span>
              </>
            )}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
};
