import ts from 'typescript';
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = join(root, 'apps/web/src/app/_components/ark-catalog');
const assets = join(root, 'apps/web/public/catalog');
const temp = mkdtempSync(join(tmpdir(), 'design-system-catalog-'));
const outdir = join(temp, 'package');

try {
  // Resolve the exact same lazy imports as the preview, including named exports.
  const { outputFiles } = await build({
    entryPoints: [join(catalog, 'example-loaders.ts')],
    format: 'esm',
    write: false,
  });
  const { exampleLoaders } = await import(
    'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
  );
  const keys = Object.keys(exampleLoaders);
  const parts = {};
  for (const key of keys) {
    const path = join(catalog, 'examples', key + '.tsx');
    const target = join(assets, key + '.txt');
    const source = readFileSync(path, 'utf8').replace(/from '([.][.\/\w-]+)'/g, (_, relative) => {
      const absolute = resolve(dirname(path), relative);
      return "from '@/" + absolute.slice(join(root, 'apps/web/src').length + 1) + "'";
    });
    const [id] = key.split('/');
    const component = id.startsWith('progress-') ? 'progress' : id.replaceAll('-', '');
    const tags = (parts[id] ??= new Set());
    const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest);
    function visit(node) {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag = node.tagName.getText(file);
        if (
          tag.split('.')[0].toLowerCase() === component ||
          (id === 'toast' && tag === 'Toaster')
        ) {
          tags.add(tag);
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, source);
  }

  const partList = Object.fromEntries(
    Object.entries(parts).map(([id, tags]) => {
      if (!tags.size) throw new Error('No component parts found for ' + id);
      return [id, [...tags]];
    }),
  );
  writeFileSync(join(catalog, 'example-parts.json'), JSON.stringify(partList, null, 2) + '\n');

  await build({
    entryPoints: [join(catalog, 'mount.tsx')],
    outdir,
    bundle: true,
    format: 'esm',
    splitting: true,
    minify: true,
    jsx: 'automatic',
    target: 'es2022',
    legalComments: 'eof',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [
      {
        name: 'browser-image',
        setup(context) {
          context.onResolve({ filter: /^next\/image$/ }, () => ({
            path: 'image',
            namespace: 'browser',
          }));
          context.onLoad({ filter: /.*/, namespace: 'browser' }, () => ({
            contents:
              'export default function Image({unoptimized, priority, ...props}) { return <img {...props} /> }',
            loader: 'jsx',
            resolveDir: catalog,
          }));
        },
      },
    ],
  });
  execFileSync(
    'panda',
    [
      'cssgen',
      '--config',
      'scripts/panda-catalog.config.ts',
      '--minify',
      '--outfile',
      join(outdir, 'styles.css'),
    ],
    { cwd: root },
  );
  writeFileSync(
    join(outdir, 'package.json'),
    JSON.stringify({
      name: '@design-system/ui',
      version: '1.0.0',
      private: true,
      type: 'module',
      exports: {
        '.': { types: './mount.d.ts', default: './mount.js' },
        './styles.css': './styles.css',
      },
    }),
  );
  const optionsPath = join(catalog, 'options.ts');
  const options = ts.createSourceFile(
    optionsPath,
    readFileSync(optionsPath, 'utf8'),
    ts.ScriptTarget.Latest,
  );
  const type = options.statements.find(
    (node) => ts.isInterfaceDeclaration(node) && node.name.text === 'ExampleOptions',
  );
  if (!type) throw new Error('Missing ExampleOptions');
  writeFileSync(
    join(outdir, 'mount.d.ts'),
    type.getText(options) +
      '\nexport declare function mount(host: HTMLElement, example: ' +
      keys.map((k) => JSON.stringify(k)).join(' | ') +
      ', options?: ExampleOptions): () => void;\n',
  );
  copyFileSync(join(root, 'THIRD_PARTY_NOTICES.md'), join(outdir, 'THIRD_PARTY_NOTICES.md'));
  execFileSync('tar', ['-czf', join(assets, 'design-system-ui.tgz'), '-C', temp, 'package']);
  console.log('Prepared ' + keys.length + ' catalog examples');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
