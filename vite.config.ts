import { defineConfig } from 'vite';

// Relative base so the build runs from any sub-path (GitHub Pages, itch.io zip).
export default defineConfig({
  base: './',
  server: { port: 5183, strictPort: true },
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
