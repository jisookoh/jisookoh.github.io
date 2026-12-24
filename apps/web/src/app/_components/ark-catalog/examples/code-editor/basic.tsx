'use client';

import { CodeEditor } from '@repo/ui/code-editor';
import type { ExampleOptions } from '../../options';

export function Basic({ label = '인사 예제' }: ExampleOptions = {}) {
  return (
    <CodeEditor.Root minWidth={0}>
      <CodeEditor.View label={label} code="console.log('안녕하세요');" />
    </CodeEditor.Root>
  );
}
