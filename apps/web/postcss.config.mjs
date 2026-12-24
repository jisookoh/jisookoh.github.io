import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(directory, '../..');

export default {
  plugins: {
    '@pandacss/dev/postcss': {
      configPath: path.join(workspaceRoot, 'panda.config.ts'),
      cwd: workspaceRoot,
    },
    [path.join(workspaceRoot, 'scripts/split-panda-css.cjs')]: { cwd: workspaceRoot },
  },
};
