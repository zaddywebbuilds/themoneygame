import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The site is served by GitHub Pages at https://zaddywebbuilds.github.io/themoneygame/
  base: process.env.BASE_PATH || '/themoneygame/',
  plugins: [react()],
  build: { assetsInlineLimit: 0, cssCodeSplit: false },
});
