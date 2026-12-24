import { defineConfig } from '@pandacss/dev';
import { walletAdminPreset } from '@repo/panda-preset';
import { referenceGlobalCss, referenceKeyframes } from './apps/web/src/app/_components/ark-catalog/reference-theme';

export default defineConfig({
  cwd: __dirname,
  preflight: true,
  presets: [walletAdminPreset],
  jsxFramework: 'react',
  strictTokens: true,
  globalCss: referenceGlobalCss,
  theme: { extend: { keyframes: referenceKeyframes } },
  importMap: '@repo/styled-system',
  outdir: 'packages/styled-system/generated',
  include: [
    './apps/web/src/**/*.{ts,tsx}',
    './packages/ui/src/**/*.{ts,tsx}',
  ],
  exclude: ['**/node_modules/**', '**/.next/**', '**/.next-dev/**', '**/dist/**'],
  dependencies: ['./packages/panda-preset/src/**/*.ts'],
  staticCss: {
    recipes: {
      toc: [{ size: ['sm', 'md', 'lg'] }],
      button: [
        {
          size: ['sm', 'md', 'lg'],
          visual: ['solid', 'outline', 'ghost', 'danger', 'primary', 'success'],
        },
      ],
      chips: [
        {
          size: ['sm', 'md', 'lg'],
          tone: ['success', 'error', 'warning', 'info'],
        },
      ],
      skeleton: [
        {
          animation: ['pulse', 'none'],
          shape: ['square', 'rounded', 'circle'],
        },
      ],
      callout: [
        {
          size: ['sm', 'md', 'lg'],
          tone: ['success', 'warning', 'danger', 'info'],
          visual: ['solid', 'outline'],
        },
      ],
      accordion: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'plain'],
        },
      ],
      angleSlider: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      avatar: [
        {
          size: ['sm', 'md', 'lg'],
          shape: ['circle', 'rounded'],
        },
      ],
      marquee: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      checkbox: [{ size: ['sm', 'md', 'lg'] }],
      clipboard: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      colorPicker: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      combobox: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      carousel: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      collapsible: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'plain'],
        },
      ],
      dialog: [
        {
          size: ['sm', 'md', 'lg'],
        },
      ],
      drawer: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      editable: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      field: [{ size: ['sm', 'md', 'lg'] }],
      fieldset: [{ size: ['sm', 'md', 'lg'] }],
      fileUpload: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      hoverCard: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      imageCropper: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      jsonTreeView: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      listbox: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      navigationMenu: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      numberInput: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      pagination: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'plain'],
        },
      ],
      passwordInput: [{ size: ['sm', 'md', 'lg'] }],
      pinInput: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      popover: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      tooltip: [{ size: ['sm', 'md', 'lg'], variant: ['solid', 'subtle'] }],
      menu: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      floatingPanel: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      tour: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      dateInput: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      datePicker: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      toast: [{ size: ['sm', 'md', 'lg'], variant: ['solid', 'subtle'] }],
      progress: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['neutral', 'success', 'warning', 'danger'],
        },
      ],
      radioGroup: [{ size: ['sm', 'md', 'lg'] }],
      ratingGroup: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      qrCode: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      scrollArea: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      select: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      segmentGroup: [{ size: ['sm', 'md', 'lg'] }],
      signaturePad: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      slider: [{ size: ['sm', 'md', 'lg'], variant: ['solid', 'subtle'] }],
      splitter: [{ density: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      steps: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['line', 'enclosed'],
        },
      ],
      switchControl: [{ size: ['sm', 'md', 'lg'] }],
      swap: [{ size: ['sm', 'md', 'lg'] }],
      timer: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['outline', 'subtle'],
        },
      ],
      treeView: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
      toggle: [{ size: ['sm', 'md', 'lg'] }],
      toggleGroup: [{ size: ['sm', 'md', 'lg'] }],
      tabs: [
        {
          size: ['sm', 'md', 'lg'],
          variant: ['line', 'enclosed'],
        },
      ],
      tagsInput: [{ size: ['sm', 'md', 'lg'], variant: ['outline', 'subtle'] }],
    },
  },
});
