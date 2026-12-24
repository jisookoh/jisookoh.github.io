import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default function nextConfig(phase: string): NextConfig {
  return withNextIntl({
    output: 'export',
    images: { unoptimized: true },
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    webpack(config, { dev, isServer }) {
      const split = config.optimization?.splitChunks;
      if (!dev && !isServer && split) {
        // Keep framework code separate. Share initial app dependencies without fragmenting each route.
        split.chunks = 'async';
        split.cacheGroups.lib.chunks = 'all';
        split.cacheGroups.appShared = {
          name: 'app-shared',
          chunks: /^app\//,
          minChunks: 2,
          enforce: true,
          priority: 20,
          test: /\.[cm]?[jt]sx?$/,
          reuseExistingChunk: true,
        };
      }
      return config;
    },
    transpilePackages: [
      '@repo/ui',
      '@repo/hooks',
      '@repo/utils',
      '@repo/styled-system',
      '@repo/api-core',
      '@repo/api-browser',
      '@repo/api-server',
      '@repo/api-next',
      '@repo/api-react-query',
    ],
  });
}
