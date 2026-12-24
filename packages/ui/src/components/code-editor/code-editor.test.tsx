import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CodeEditor as PublicCodeEditor } from '@repo/ui';

import { CodeEditor } from './index';

describe('CodeEditor', () => {
  it('renders code through the compound API', () => {
    render(
      <CodeEditor.Root>
        <CodeEditor.Header>
          <CodeEditor.Meta>
            <CodeEditor.WindowControls />
            <CodeEditor.Language>json</CodeEditor.Language>
          </CodeEditor.Meta>
          <CodeEditor.Actions>
            <button type="button">Copy</button>
          </CodeEditor.Actions>
        </CodeEditor.Header>
        <CodeEditor.View code={'{\n  "ok": true\n}'} label="JSON example" />
      </CodeEditor.Root>,
    );

    const view = screen.getByLabelText('JSON example');
    expect(view.textContent).toContain('"ok": true');
    expect(screen.getByText('json')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Copy' })).toBeTruthy();
  });

  it('sets a minimum surface width so the root can scroll horizontally', () => {
    const { container } = render(
      <CodeEditor.Root minWidth={640}>
        <CodeEditor.View code="const value = true;" label="TypeScript example" />
      </CodeEditor.Root>,
    );

    const root = container.querySelector('[data-scope=code-editor]');
    expect(root?.getAttribute('style')).toContain('--code-editor-min-width: 640px');
    expect(root?.querySelector('[data-part=surface]')).toBeTruthy();
  });

  it('exports the same namespace from the public root', () => {
    expect(PublicCodeEditor.Root).toBe(CodeEditor.Root);
  });
});
