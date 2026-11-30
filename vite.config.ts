import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
const STAMP = new Date().toISOString();
const LATEST_APK = { apk: '1.0.3', apkFile: 'MawsuatAfrica-1.0.3.apk' };
/* version.json: أحدث بناء منشور وأحدث تطبيق APK. تقرأه شاشة «التحديث» في الإعدادات. */
const versionFile = () => ({ name: 'version-file', generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: STAMP, ...LATEST_APK }) }); } });
export default defineConfig({
  base: './',
  plugins: [react(), versionFile()],
  resolve: { alias: { '@instinct/files': path.resolve(__dirname, 'src/kit/index.tsx') } },
  define: { __BUILD_STAMP__: JSON.stringify(STAMP) },
  build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
});
