import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../static',
  server: { host: '0.0.0.0', port: 8080, open: true },
  build: { outDir: '../dist', emptyOutDir: true, sourcemap: true },
});
