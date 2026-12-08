// @ts-check
import { defineConfig, envField } from 'astro/config';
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
  env: {
    schema: {
      // Formulário de diagnóstico (blueprint, seção 8). Todas opcionais para o build não depender delas.
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEAD_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CLICKUP_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      CLICKUP_LIST_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  build: {
    inlineStylesheets: 'always',
  },
});
