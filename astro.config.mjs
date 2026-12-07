// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Páginas fora do sitemap: confirmação de envio (noindex) e 404.
const SEM_SITEMAP = ['/obrigado/', '/404/'];

export default defineConfig({
  site: 'https://argondizzo.com.br',
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  integrations: [
    sitemap({
      filter: (page) => !SEM_SITEMAP.some((p) => page.endsWith(p)),
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});
