'use client';

import { Button } from '@repo/ui/button';
import { useState } from 'react';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  visual = 'solid',
  disabled = false,
  isLoading = false,
  label = '저장하기',
}: ExampleOptions = {}) {
  const [saved, setSaved] = useState(false);
  return (
    <Button
      size={size}
      visual={visual}
      disabled={disabled}
      isLoading={isLoading}
      onClick={() => setSaved(!saved)}
    >
      {saved ? '저장 취소' : label}
    </Button>
  );
}
