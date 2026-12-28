import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import ts from 'typescript';

const web = new URL('../apps/web/', import.meta.url);
const messages = (name) =>
  JSON.parse(readFileSync(new URL('messages/' + name + '.json', web), 'utf8'));
const locales = { ko: messages('demos/ko'), en: messages('demos/en'), zh: messages('demos/zh') };
const descriptions = { ko: messages('examples/ko'), zh: messages('examples/zh') };

// Translate literal content only. Keep JSX, expressions and the downloadable source in sync.
function translate(file, locale) {
  const edits = [];
  function visit(node) {
    if (ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateLiteralToken(node)) {
      const key = node.text.trim();
      const value = locales[locale][key];
      if (typeof value === 'string') {
        const start = ts.isJsxText(node) ? node.getFullStart() : node.getStart(file);
        const raw = file.text.slice(start, node.end);
        const replacement = raw.startsWith("'")
          ? value.replaceAll("'", "\\'")
          : raw.startsWith('"')
            ? value.replaceAll('"', '&quot;')
            : value;
        edits.push([start, node.end, raw.replace(key, () => replacement)]);
      } else if (locale !== 'ko' && /[가-힣]/.test(key))
        throw new Error(file.fileName + ': ' + key);
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  let source = file.text;
  for (const [start, end, text] of edits.reverse())
    source = source.slice(0, start) + text + source.slice(end);
  return source.replace("Intl.DisplayNames(['ko']", "Intl.DisplayNames(['" + locale + "']");
}

export function createWriter(root, catalog, entries) {
  const notes = new Map();
  for (const { id, examples } of entries) {
    for (const [index, item] of examples.entries()) {
      if (!item.description) continue;
      for (const locale of Object.keys(locales)) {
        const text = locale === 'en' ? item.description : descriptions[locale][id]?.[item.id];
        if (!text) throw new Error('Missing ' + locale + ' ' + id + '/' + item.id);
        if (index === 0) continue;
        const key = locale + '/' + item.source;
        if (!notes.has(key)) notes.set(key, {});
        notes.get(key)[id] = text;
      }
    }
  }
  const names = new Map(
    Array.from(
      readFileSync(join(catalog, 'example-loaders.ts'), 'utf8').matchAll(
        /"([^"]+)": .*default: module\.(\w+)/g,
      ),
      (m) => [m[1], m[2]],
    ),
  );
  function write(path, text) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
  return function generate(key, gallery = false) {
    const path = join(catalog, gallery ? '../design-system-showcase' : 'examples', key + '.tsx');
    const source = readFileSync(path, 'utf8').replace(
      /(from |import )'([.][.\/\w-]+)'/g,
      (_, prefix, relative) =>
        prefix +
        "'@/" +
        resolve(dirname(path), relative).slice(join(root, 'apps/web/src').length + 1) +
        "'",
    );
    const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
    const name = gallery ? source.match(/export function (\w+Gallery)/)?.[1] : names.get(key);
    if (!name) throw new Error('Missing export: ' + key);
    for (const locale of Object.keys(locales)) {
      const localized = translate(file, locale);
      if (!gallery)
        write(
          join(root, 'apps/web/public/catalog', locale === 'ko' ? '' : locale, key + '.txt'),
          localized,
        );
      const note = notes.get(locale + '/' + key);
      const extra = gallery
        ? ''
        : 'export const descriptions = ' + JSON.stringify(note ?? {}) + ';\n';
      write(
        join(root, 'apps/web/.catalog', gallery ? 'galleries' : 'examples', locale, key + '.tsx'),
        localized + '\nexport { ' + name + ' as default };\n' + extra,
      );
    }
    return file;
  };
}
