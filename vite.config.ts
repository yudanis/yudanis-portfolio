import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On GitHub Pages a project site is served from https://<user>.github.io/<repo>/.
// The deploy workflow sets BASE_PATH automatically (repo name), so no edit is
// needed here. For local development the site is served from '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },
});
