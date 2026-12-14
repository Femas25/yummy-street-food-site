import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://yummy-streetfood.be',
  integrations: [tailwind()],
  // CSS critique inliné dans le HTML (évite une feuille de style bloquante) ; une seule feuille, ~36 ko avant compression.
  build: { inlineStylesheets: 'always' },
});
