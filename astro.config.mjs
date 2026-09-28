import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { tableCaptions } from './src/lib/markdown/tableCaptions.mjs';

export default defineConfig({
  site: 'https://nickstrayer.me',
  output: 'static',
  markdown: {
    processor: satteri({
      hastPlugins: [tableCaptions],
    }),
  },
  // Preserve spacing around inline components when upgrading from Astro 5.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    mdx()
  ]
});
