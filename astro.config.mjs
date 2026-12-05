// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://hydrofix.com',
  integrations: [sitemap()],
  vite: {
    build: {
      // Astro 7.4.x emits page CSS but fails to attach it to the generated HTML
      // when CSS code splitting is enabled (the parent-module walk returns no
      // pages). Disabling splitting emits one shared stylesheet and links it on
      // every page. Revisit when the Astro/Vite toolchain is upgraded.
      cssCodeSplit: false
    },
    plugins: [tailwindcss()]
  }
});