'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Avatar } from '@repo/ui/avatar';
import { useState } from 'react';
export const Events = () => {
  const [status, setStatus] = useState('loading...');
  return (
    <div className="vstack">
      <output>상태: {status}</output>
      <Avatar.Root onStatusChange={(e) => setStatus(e.status)}>
        <Avatar.Fallback>PA</Avatar.Fallback>
        <Avatar.Image
          src="https://i.pravatar.cc/3000?u=a"
          alt="프로필 사진"
        />
      </Avatar.Root>
    </div>
  );
};
