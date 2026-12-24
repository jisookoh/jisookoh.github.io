'use client';

import { CodeEditor } from '@repo/ui/code-editor';
import { catalogStyles as styles } from './catalog.styles';

export function CodeEditorBlock({ label, code }: { label: string; code: string }) {
  return (
    <CodeEditor.Root minWidth={0}>
      <CodeEditor.View className={styles.code} label={label} code={code} />
    </CodeEditor.Root>
  );
}
