'use client';

import { JsonTreeView } from '@repo/ui/json-tree-view';
import { ChevronRight } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  return (
    <JsonTreeView.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      data={{ '이름': '다온', '관심사': ['여행', '음악'] }}
      defaultExpandedDepth={2}
    >
      <JsonTreeView.Tree aria-label="프로필" arrow={<ChevronRight aria-hidden />} indentGuide />
    </JsonTreeView.Root>
  );
}
