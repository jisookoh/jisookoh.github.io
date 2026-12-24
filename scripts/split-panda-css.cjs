const { Builder } = require('@pandacss/node');
const path = require('node:path');

// Classify selectors using Panda's own extraction, keeping the full build's
// media queries, declarations and layer order intact.
async function getShellSelectors(postcss, cwd) {
  const builder = new Builder();
  await builder.setup({ cwd, configPath: path.join(cwd, 'scripts/panda-shell.config.ts') });
  builder.extract();
  const shell = postcss.root();
  builder.write(shell);
  const selectors = new Set();
  shell.walkRules((rule) => selectors.add(rule.selector));
  return selectors;
}

module.exports = ({ cwd }) => {
  let shell;
  return {
    postcssPlugin: 'split-panda-css',
    async OnceExit(root, { postcss, result }) {
      const file = path.basename(result.opts.from);
      if (file !== 'globals.css' && file !== 'examples.css') return;
      const deferred = file === 'examples.css';
      if (process.env.NODE_ENV !== 'production') {
        if (deferred) root.removeAll();
        return;
      }
      result.messages.push({
        type: 'dependency',
        plugin: 'split-panda-css',
        file: path.join(cwd, 'scripts/panda-shell.config.ts'),
      });
      const selectors = await (shell ??= getShellSelectors(postcss, cwd));
      root.each((layer) => {
        if (
          layer.name !== 'layer' ||
          !['recipes', 'recipes.slots', 'utilities'].includes(layer.params)
        ) {
          if (deferred) layer.remove();
          return;
        }
        layer.walkRules((rule) => {
          if (selectors.has(rule.selector) === deferred) rule.remove();
        });
      });
    },
  };
};
module.exports.postcss = true;
