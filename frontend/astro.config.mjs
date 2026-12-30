import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://issam-lammri.com',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (url) => new URL(url).pathname !== '/',
    }),
  ],
  vite: {
    server: {
      proxy: {
        '/contact-token': 'http://127.0.0.1:8081',
        '/contact-me': 'http://127.0.0.1:8081',
      },
    },
  },
});
