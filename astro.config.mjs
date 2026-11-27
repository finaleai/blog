import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://finaleai.top',
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
