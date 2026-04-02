import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import rehypeVignette from './src/plugins/rehype-vignette.mjs';

export default defineConfig({
  integrations: [tailwind()],
  markdown: {
    rehypePlugins: [rehypeVignette],
  },
  trailingSlash: 'ignore',
});
