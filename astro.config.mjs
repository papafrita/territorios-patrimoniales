// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // En GitHub Pages el sitio vive bajo una subruta; el workflow define ambas variables.
  site: process.env.SITE_URL ?? 'https://territoriospatrimoniales.cl',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  // Permite que los estilos de una página alcancen a los componentes hijos vía la prop `class`.
  scopedStyleStrategy: 'class',
  integrations: [sitemap()],
});
