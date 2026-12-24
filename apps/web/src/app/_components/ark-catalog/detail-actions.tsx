'use client';

import { useState } from 'react';
import { Button } from '@repo/ui/button';
import { Check, Copy, Star } from '@repo/ui/icons';
import { catalogStyles as s } from './catalog.styles';
import { FAVORITES_KEY, toggleStorageListItem, useStorageList } from './use-storage-list';

export function DetailActions({ id }: { id: string }) {
  const favorites = useStorageList(FAVORITES_KEY);
  const isFavorite = favorites?.includes(id) ?? false;
  const [copiedLink, setCopiedLink] = useState(false);

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {}
  }

  return (
    <div className={s.detailActions}>
      <Button
        type="button"
        size="sm"
        visual="outline"
        aria-pressed={isFavorite}
        onClick={() => toggleStorageListItem(FAVORITES_KEY, id)}
      >
        <Star size={15} aria-hidden fill={isFavorite ? '#f59e0b' : 'none'} />
        {isFavorite ? '즐겨찾기됨' : '즐겨찾기'}
      </Button>
      <Button type="button" size="sm" visual="outline" onClick={copyShareLink}>
        {copiedLink ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        <span aria-live="polite">{copiedLink ? '링크 복사됨' : '옵션 링크 복사'}</span>
      </Button>
    </div>
  );
}
