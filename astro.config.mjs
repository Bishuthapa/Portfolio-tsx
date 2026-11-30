// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Must match the host Vercel serves with a 200. The apex domain 308-redirects to www,
  // so canonicals and sitemap URLs must use www or Google reports "Page with redirect".
  site: 'https://www.bishesh-thapa.com.np',
  // One URL per page: /blog, never /blog/. vercel.json (cleanUrls + trailingSlash:false)
  // redirects the other forms so Google doesn't see duplicates.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
