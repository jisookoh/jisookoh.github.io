'use client';
import { useTranslations } from 'next-intl';

import { useState } from 'react';
import { Button } from '@repo/ui/button';
import { Popover } from '@repo/ui/popover';
import { catalogStyles as s } from './catalog.styles';

export default function MoreSuggestions({ onSelect }: { onSelect: (word: string) => void }) {
  const t = useTranslations('page');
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
          {t('more')}
        </button>
      </Popover.Trigger>
      <Popover.Positioner className={s.morePositioner}>
        <Popover.Content className={s.morePopover}>
          <Popover.Title>{t('browse')}</Popover.Title>
          <div className={s.moreChipGrid}>
            {t('extra')
              .split(',')
              .map((word) => (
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
