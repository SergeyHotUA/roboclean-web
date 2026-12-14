import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

function publicDirectoryIndex() {
  const indexes = {
    '/marketing': '/marketing/index.html',
    '/marketing/': '/marketing/index.html',
    '/admin': '/admin/index.html',
    '/admin/': '/admin/index.html',
  };

  return {
    name: 'public-directory-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = req.url?.split('?')[0];
        if (path && indexes[path]) req.url = indexes[path];
        next();
      });
    },
  };
}

export default defineConfig({
  site: 'https://robocleaner.galaxys.info',
  output: 'static',
  trailingSlash: 'never',
  server: {
    port: 8080,
    host: true,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin'),
    }),
  ],
  vite: {
    plugins: [publicDirectoryIndex()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
