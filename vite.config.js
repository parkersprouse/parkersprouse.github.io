import { defineConfig } from 'vite';

import { fingerprintPublicFiles } from './lib/fingerprint_public_files.js';

export default defineConfig({
  appType: 'spa',
  base: '/',
  build: {
    assetsDir: '.',
    copyPublicDir: true,
    cssMinify: 'lightningcss',
    emptyOutDir: true,
    outDir: 'dist',
    sourcemap: true,
    target: 'es2018',
  },
  css: {
    lightningcss: {
      drafts: {
        customMedia: true,
      },
    },
    transformer: 'lightningcss',
  },
  dev: {
    css: {
      sourcemap: true,
    }
  },
  plugins: [
    fingerprintPublicFiles(),
  ],
});
