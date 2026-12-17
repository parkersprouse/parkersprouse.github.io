import { defineConfig } from 'vite';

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
});
