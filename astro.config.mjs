// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.nikkocausapin.dev',
  trailingSlash: 'always',
  prefetch: true,
  // Server islands need the adapter's function; every page opts back into prerendering.
  output: 'server',
  adapter: vercel(),
  env: {
    schema: {
      GITHUB_CONTRIBUTIONS_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      UPSTASH_REDIS_REST_URL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      UPSTASH_REDIS_REST_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      KV_REST_API_URL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      KV_REST_API_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
  devToolbar: {
    enabled: false,
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '@': '/src' },
    },
  },

  integrations: [icon(), sitemap()],
});
