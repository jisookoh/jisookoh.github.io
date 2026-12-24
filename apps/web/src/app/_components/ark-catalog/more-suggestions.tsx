'use client';

import { useState } from 'react';
import { Button } from '@repo/ui/button';
import { Popover } from '@repo/ui/popover';
import { catalogStyles as s } from './catalog.styles';

const moreSuggestions = [
  '아래에서 올라오는 창',
  '켜고 끄기',
  '회색 박스',
  'OTP',
  '해시태그',
  '화면 분할',
  '달력',
  '드롭다운',
  '자동완성',
  '접기 펼치기',
  '진행 바',
  '배지',
] as const;

export default function MoreSuggestions({ onSelect }: { onSelect: (word: string) => void }) {
  const [moreOpen, setMoreOpen] = useState(true);
  return (
    <Popover.Root
      lazyMount
      size="sm"
      open={moreOpen}
      onOpenChange={({ open }) => setMoreOpen(open)}
      positioning={{ placement: 'bottom-end' }}
    >
      <Popover.Trigger asChild>
        <button type="button" className={s.moreHintBtn}>
          더보기 +
        </button>
      </Popover.Trigger>
      <Popover.Positioner className={s.morePositioner}>
        <Popover.Content className={s.morePopover}>
          <Popover.Title>생김새·용도로 찾아보기</Popover.Title>
          <div className={s.moreChipGrid}>
            {moreSuggestions.map((word) => (
              <Button
                type="button"
                size="sm"
                visual="outline"
                key={word}
                className={s.morePopoverChip}
                onClick={() => {
                  onSelect(word);
                  setMoreOpen(false);
                }}
              >
                {word}
              </Button>
            ))}
          </div>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  );
}
