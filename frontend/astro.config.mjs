import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://koozy.live',
  integrations: [react()],
  outDir: './dist-astro',
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:8000',
          configure: (proxy) => {
            proxy.on('error', (_err, req, res) => {
              if (res.headersSent) return;
              if (req.url?.startsWith('/api/auth/me')) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ is_authenticated: false, user: null }));
              } else {
                res.writeHead(502, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Backend unavailable' }));
              }
            });
          },
        },
        '^/auth/(google|logout)': {
          target: 'http://localhost:8000',
        },
        '/ws': {
          target: 'ws://localhost:8000',
          ws: true,
        },
        '/static': 'http://localhost:8000',
        '/admin': 'http://localhost:8000',
        '/host/sessions': 'http://localhost:8000',
        '/dev': 'http://localhost:8000',
        '^/host/quizzes/\\d+/questions': {
          target: 'http://localhost:8000',
        },
        '^/join/[A-Za-z0-9]{5}(/|$)': {
          target: 'http://localhost:8000',
        },
      },
    },
  },
});
