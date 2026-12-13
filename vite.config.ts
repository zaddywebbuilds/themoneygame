import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // BASE_PATH=/themoneygame/ for GitHub Pages; the default '/' suits Vercel and any domain root.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: { assetsInlineLimit: 0, cssCodeSplit: false },
});
