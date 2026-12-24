'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Avatar, useAvatar } from '@repo/ui/avatar';
import { useState } from 'react';
import button from '../../styles/button';
export const RootProvider = () => {
  const [count, setCount] = useState(0);
  const avatar = useAvatar();
  return (
    <div className="vstack">
      <button type="button" className={button.Root} onClick={() => setCount(count + 1)}>
        프로필 사진 바꾸기
      </button>

      <Avatar.RootProvider value={avatar}>
        <Avatar.Fallback>PA</Avatar.Fallback>
        <Avatar.Image
          src={`https://i.pravatar.cc/300?u=${count}`}
          alt="프로필 사진"
        />
      </Avatar.RootProvider>
    </div>
  );
};
