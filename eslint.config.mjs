import { FlatCompat } from '@eslint/eslintrc';
import nextPlugin from '@next/eslint-plugin-next';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import { defineConfig, globalIgnores } from 'eslint/config';

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

const nextConfigs = compat.extends('next/core-web-vitals', 'next/typescript').map((config) => ({
  ...config,
  files: ['apps/web/**/*.{js,jsx,ts,tsx}'],
}));

export default defineConfig([
  {
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {},
  },
  ...nextConfigs,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': typescriptEslint,
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['packages/ui/src/components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@ark-ui/react/portal',
              importNames: ['Portal'],
              message: 'Use internal/portal so overlay viewport tracking is shared across components.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@repo/ui',
              message:
                'Use the component subpath export so unrelated client modules stay out of the bundle.',
            },
            {
              name: '@/app/_components',
              message:
                'Import the concrete component module across Next.js server/client boundaries.',
            },
            {
              name: './_components',
              message:
                'Import the concrete component module across Next.js server/client boundaries.',
            },
            {
              name: '../_components',
              message:
                'Import the concrete component module across Next.js server/client boundaries.',
            },
            {
              name: '../../_components',
              message:
                'Import the concrete component module across Next.js server/client boundaries.',
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    '**/.catalog/**',
    '**/.next/**',
    '**/.next-dev/**',
    'apps/web/out/**',
    '**/next-env.d.ts',
    'node_modules/**',
    'coverage/**',
    'dist/**',
    'packages/styled-system/generated/**',
  ]),
]);
