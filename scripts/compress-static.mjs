import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';

const output = fileURLToPath(new URL('../apps/web/out/', import.meta.url));

// Keep originals for hosts and clients without Brotli support.
for (const file of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !/\.(css|html|js|json|svg|txt)$/.test(file.name)) continue;
  const path = join(file.parentPath, file.name);
  const source = await readFile(path);
  const compressed = brotliCompressSync(source, {
    params: { [constants.BROTLI_PARAM_QUALITY]: 9 },
  });
  if (compressed.length < source.length) await writeFile(path + '.br', compressed);
}
