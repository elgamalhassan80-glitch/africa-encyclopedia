import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@instinct/files': path.resolve(__dirname, 'src/kit/index.tsx') } },
  define: { __BUILD_STAMP__: JSON.stringify(new Date().toISOString()) },
  build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
});
