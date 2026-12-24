import { defineConfig } from '@pandacss/dev';
import { walletAdminPreset } from '@repo/panda-preset';
import config from '../panda.config';

// Keep the boilerplate's body, form and page defaults out of consuming applications.
export default defineConfig({
  ...config,
  presets: [{ ...walletAdminPreset, globalCss: {} }],
  preflight: { scope: '.design-system-ui', level: 'parent' },
  include: [
    './apps/web/src/app/_components/ark-catalog/examples/**/*.{ts,tsx}',
    './apps/web/src/app/_components/ark-catalog/styles/*.ts',
    './apps/web/src/app/_components/ark-catalog/example.styles.ts',
    './packages/ui/src/**/*.{ts,tsx}',
  ],
});
