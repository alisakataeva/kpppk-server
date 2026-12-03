import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // JS и CSS собираются с хешами в именах. После `npm run build` скриптом
    // scripts/copy-to-django.sh файлы копируются в mysite/static/assets/
    // под фиксированными именами index.js / index.css, которые уже заданы
    // в шаблоне Django mysite/templates/index.html.
  },
});