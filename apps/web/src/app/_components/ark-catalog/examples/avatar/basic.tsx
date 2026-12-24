'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Avatar } from '@repo/ui/avatar';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  shape = 'circle',
  label = '민지',
}: ExampleOptions = {}) {
  return (
    <Avatar.Root size={size} shape={shape === 'rounded' ? 'rounded' : 'circle'}>
      <Avatar.Fallback>{label}</Avatar.Fallback>
      <Avatar.Image src="https://i.pravatar.cc/300?u=a" alt="프로필 사진" />
    </Avatar.Root>
  );
}
