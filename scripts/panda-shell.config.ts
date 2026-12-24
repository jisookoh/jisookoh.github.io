import { defineConfig } from '@pandacss/dev';
import config from '../panda.config';

// Components rendered before the preview or a deferred gallery opens.
const shell = [
  'avatar',
  'button',
  'callout',
  'chips',
  'code-editor',
  'dialog',
  'field',
  'marquee',
  'popover',
  'skeleton',
  'swap',
  'table',
  'tabs',
  'toast',
  'toggle',
];

export default defineConfig({
  ...config,
  include: [
    './apps/web/src/**/*.{ts,tsx}',
    ...shell.map((name) => `./packages/ui/src/components/${name}/**/*.{ts,tsx}`),
  ],
  exclude: [
    ...(config.exclude ?? []),
    '**/ark-catalog/examples/**',
    '**/ark-catalog/styles/**',
    '**/ark-catalog/example*.{ts,tsx}',
    '**/design-system-showcase/{advanced,form-controls,form-inputs,navigation,overlays}-gallery.tsx',
    '**/*.test.{ts,tsx}',
  ],
  staticCss: {
    recipes: Object.fromEntries(
      Object.entries(config.staticCss?.recipes ?? {}).filter(([name]) => shell.includes(name)),
    ),
  },
});
