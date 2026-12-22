import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { localStudioPlugin } from './scripts/local-studio.mjs';

const pages = process.env.BLOG_PAGES === '1';
const base = pages ? '/blog/' : '/';

// Markdown links are stored relative to the site root, including in the local editor.
function prefixMarkdownLinks() {
  function visit(node) {
    if (node.url?.startsWith('/') && !node.url.startsWith('//')) {
      if (node.type === 'link' && node.url.startsWith('/downloads/')) {
        node.data ??= {};
        node.data.hProperties = { ...node.data.hProperties, download: true };
      }
      node.url = base + node.url.slice(1);
    }
    node.children?.forEach(visit);
  }
  return visit;
}

export default defineConfig({
  site: 'https://finaleai.github.io',
  base,
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !/^(?:studio|moments|reading|offline\.html|kb\/.+)\/?$/.test(new URL(page).pathname.slice(base.length)),
    }),
  ],
  vite: { plugins: [localStudioPlugin()] },
  markdown: {
    remarkPlugins: [prefixMarkdownLinks],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
