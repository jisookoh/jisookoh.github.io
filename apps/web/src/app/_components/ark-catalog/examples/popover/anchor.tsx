'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { XIcon } from '@repo/ui/icons';
import field from '../../styles/field';
export const Anchor = () => {
  return (
    <Popover.Root>
      <div className="hstack">
        <Popover.Trigger>눌러 보세요</Popover.Trigger>
        <Popover.Anchor>
          <input
            aria-label="여기에 입력하세요"
            className={field.Input}
            placeholder="여기에 입력하세요…"
          />
        </Popover.Anchor>
      </div>

      <Popover.Positioner>
        <Popover.Content>
          <Popover.CloseTrigger aria-label="닫기">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title>제목</Popover.Title>
          <Popover.Description>설명</Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  );
};
