import type { ReactNode } from 'react';

const CONTROL_KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'return',
  'if',
  'else',
  'default',
  'switch',
  'case',
  'break',
  'continue',
  'try',
  'catch',
  'finally',
  'throw',
  'for',
  'of',
  'in',
  'while',
  'as',
]);

const DECL_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'type',
  'interface',
  'class',
  'extends',
  'implements',
  'new',
  'true',
  'false',
  'null',
  'undefined',
  'typeof',
  'readonly',
  'void',
  'constructor',
  'async',
  'await',
]);

const TOKEN_COLORS = {
  comment: '#6A9955',
  string: '#CE9178',
  control: '#C586C0',
  keyword: '#569CD6',
  component: '#4EC9B0',
  tag: '#569CD6',
  bracket: '#808080',
  attr: '#9CDCFE',
  number: '#B5CEA8',
  fn: '#DCDCAA',
} as const;

const TOKEN_PATTERN =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(<\/?)([A-Za-z][A-Za-z0-9.:-]*)|(\/?>)|(\b[A-Za-z_$][A-Za-z0-9_$-]*)(?=\s*=)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][A-Za-z0-9_$]*)(?=\s*\()|(\b[A-Za-z_$][A-Za-z0-9_$]*\b)/g;

export function highlightCodeLine(line: string, lineIndex: number): ReactNode {
  if (!line) return ' ';

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let tokenIndex = 0;

  TOKEN_PATTERN.lastIndex = 0;
  for (let match = TOKEN_PATTERN.exec(line); match !== null; match = TOKEN_PATTERN.exec(line)) {
    const start = match.index;
    if (start > lastIndex) {
      nodes.push(line.slice(lastIndex, start));
    }

    const [full, comment, str, tagOpen, tagName, tagClose, attr, num, fn, ident] = match;
    const key = `${lineIndex}-${tokenIndex++}`;

    if (comment) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.comment, fontStyle: 'italic' }}>
          {comment}
        </span>,
      );
    } else if (str) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.string }}>
          {str}
        </span>,
      );
    } else if (tagOpen && tagName) {
      const isComponent = /^[A-Z]/.test(tagName) || tagName.includes('.');
      nodes.push(
        <span key={key}>
          <span style={{ color: TOKEN_COLORS.bracket }}>{tagOpen}</span>
          <span style={{ color: isComponent ? TOKEN_COLORS.component : TOKEN_COLORS.tag }}>
            {tagName}
          </span>
        </span>,
      );
    } else if (tagClose) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.bracket }}>
          {tagClose}
        </span>,
      );
    } else if (attr) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.attr }}>
          {attr}
        </span>,
      );
    } else if (num) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.number }}>
          {num}
        </span>,
      );
    } else if (fn) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.fn }}>
          {fn}
        </span>,
      );
    } else if (ident && CONTROL_KEYWORDS.has(ident)) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.control }}>
          {ident}
        </span>,
      );
    } else if (ident && DECL_KEYWORDS.has(ident)) {
      nodes.push(
        <span key={key} style={{ color: TOKEN_COLORS.keyword }}>
          {ident}
        </span>,
      );
    } else {
      nodes.push(full);
    }

    lastIndex = start + full.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}
