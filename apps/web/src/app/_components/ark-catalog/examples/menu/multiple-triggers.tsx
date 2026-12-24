'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { Portal } from '@ark-ui/react/portal';
import { EllipsisVerticalIcon } from '@repo/ui/icons';
import styles from '../../styles/menu';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
interface Message {
  id: string;
  sender: string;
  preview: string;
}
const messages: Message[] = [
  { id: '1', sender: 'Alice Johnson', preview: 'Hey, can you review the latest PR?' },
  { id: '2', sender: 'Bob Smith', preview: 'Meeting notes from today are attached.' },
  { id: '3', sender: 'Carol Davis', preview: 'The deploy finished successfully!' },
];
export const MultipleTriggers = () => (
  <Menu.Root
    onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}
    positioning={{ placement: 'right-start' }}
  >
    <div className={styles.MessageList}>
      {messages.map((msg) => (
        <div key={msg.id} className={styles.MessageItem}>
          <div className={styles.MessageContent}>
            <div className={styles.MessageSender}>{msg.sender}</div>
            <div className={styles.MessagePreview}>{msg.preview}</div>
          </div>
          <Menu.Trigger
            aria-label={`Actions for ${msg.sender}`}
            value={msg.id}
          >
            <EllipsisVerticalIcon />
          </Menu.Trigger>
        </div>
      ))}
    </div>
    <Portal>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="reply">
            답장
          </Menu.Item>
          <Menu.Item value="forward">
            전달
          </Menu.Item>
          <Menu.Item value="archive">
            보관
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item value="delete">
            삭제
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
);
