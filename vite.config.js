import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

function serveAppHtmlInDev() {
  return {
    name: 'serve-app-html-in-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
  };
}

function copyBuiltIndexToRoot() {
  return {
    name: 'copy-built-index-to-root',
    closeBundle() {
      copyFileSync(resolve('dist/app.html'), resolve('index.html'));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    serveAppHtmlInDev(),
    react(),
    tailwindcss(),
    viteSingleFile(),
    copyBuiltIndexToRoot(),
  ],
  build: {
    rollupOptions: {
      input: resolve('app.html'),
    },
  },
});
