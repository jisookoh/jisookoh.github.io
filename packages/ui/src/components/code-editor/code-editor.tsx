import { forwardRef, memo } from 'react';
import type { CSSProperties } from 'react';

import { mergeClassNames } from '../../internal';
import { codeEditorRecipe } from './code-editor.recipe';
import { highlightCodeLine } from './highlight';
import type * as T from './code-editor.types';

const styles = codeEditorRecipe();

type CodeEditorRootStyle = CSSProperties & {
  '--code-editor-min-width'?: string;
};

function toCssLength(value: T.CodeEditorCssLength | undefined) {
  return typeof value === 'number' ? `${value}px` : value;
}

function getRootStyle(
  style: CSSProperties | undefined,
  minWidth: T.CodeEditorCssLength | undefined,
) {
  const resolvedMinWidth = toCssLength(minWidth);
  if (resolvedMinWidth === undefined) return style;

  return {
    ...style,
    '--code-editor-min-width': resolvedMinWidth,
  } satisfies CodeEditorRootStyle;
}

export const CodeEditorRoot = forwardRef<HTMLDivElement, T.CodeEditorRootProps>(
  function CodeEditorRoot({ children, className, minWidth, style, ...props }, ref) {
    return (
      <div
        {...props}
        className={mergeClassNames(styles.root, className)}
        data-scope="code-editor"
        ref={ref}
        style={getRootStyle(style, minWidth)}
      >
        <div className={styles.surface} data-part="surface">
          {children}
        </div>
      </div>
    );
  },
);
CodeEditorRoot.displayName = 'CodeEditor.Root';

export const CodeEditorHeader = forwardRef<HTMLDivElement, T.CodeEditorHeaderProps>(
  function CodeEditorHeader({ className, ...props }, ref) {
    return (
      <div
        {...props}
        className={mergeClassNames(styles.header, className)}
        data-part="header"
        ref={ref}
      />
    );
  },
);
CodeEditorHeader.displayName = 'CodeEditor.Header';

export const CodeEditorMeta = forwardRef<HTMLDivElement, T.CodeEditorMetaProps>(
  function CodeEditorMeta({ className, ...props }, ref) {
    return (
      <div
        {...props}
        className={mergeClassNames(styles.meta, className)}
        data-part="meta"
        ref={ref}
      />
    );
  },
);
CodeEditorMeta.displayName = 'CodeEditor.Meta';

export const CodeEditorWindowControls = forwardRef<
  HTMLSpanElement,
  T.CodeEditorWindowControlsProps
>(function CodeEditorWindowControls({ className, ...props }, ref) {
  return (
    <span
      {...props}
      aria-hidden={true}
      className={mergeClassNames(styles.windowControls, className)}
      data-part="window-controls"
      ref={ref}
    >
      <span className={styles.windowControl} data-tone="danger" />
      <span className={styles.windowControl} data-tone="warning" />
      <span className={styles.windowControl} data-tone="success" />
    </span>
  );
});
CodeEditorWindowControls.displayName = 'CodeEditor.WindowControls';

export const CodeEditorLanguage = forwardRef<HTMLSpanElement, T.CodeEditorLanguageProps>(
  function CodeEditorLanguage({ className, ...props }, ref) {
    return (
      <span
        {...props}
        className={mergeClassNames(styles.language, className)}
        data-part="language"
        ref={ref}
      />
    );
  },
);
CodeEditorLanguage.displayName = 'CodeEditor.Language';

export const CodeEditorActions = forwardRef<HTMLDivElement, T.CodeEditorActionsProps>(
  function CodeEditorActions({ className, ...props }, ref) {
    return (
      <div
        {...props}
        className={mergeClassNames(styles.actions, className)}
        data-part="actions"
        ref={ref}
      />
    );
  },
);
CodeEditorActions.displayName = 'CodeEditor.Actions';

const CodeLine = memo(function CodeLine({ line, index }: { line: string; index: number }) {
  return (
    <span className={styles.line}>
      <span aria-hidden={true} className={styles.lineNumber}>
        {index + 1}
      </span>
      <span>{highlightCodeLine(line, index)}</span>
    </span>
  );
});

export const CodeEditorView = forwardRef<HTMLPreElement, T.CodeEditorViewProps>(
  function CodeEditorView({ className, code, label, ...props }, ref) {
    return (
      <pre
        {...props}
        aria-label={label}
        className={mergeClassNames(styles.view, className)}
        data-part="view"
        ref={ref}
        tabIndex={props.tabIndex ?? 0}
      >
        <code className={styles.code}>
          {code.split('\n').map((line, index) => (
            <CodeLine key={index} line={line} index={index} />
          ))}
        </code>
      </pre>
    );
  },
);
CodeEditorView.displayName = 'CodeEditor.View';

export const CodeEditor = {
  Actions: CodeEditorActions,
  Header: CodeEditorHeader,
  Language: CodeEditorLanguage,
  Meta: CodeEditorMeta,
  Root: CodeEditorRoot,
  View: CodeEditorView,
  WindowControls: CodeEditorWindowControls,
} as const;
