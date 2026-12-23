import { sitePath } from '../utils/site-path';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../site.config';
import { getPublishedPosts } from '../utils/posts';
import { escapeXml, xmlResponse } from '../utils/xml';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const pages = ['/', '/archive', '/projects', '/kb/'].map((path) => ({ path, updated: undefined }));
  const english = await getPublishedPosts(true);
  const entries = [
    ...pages.map(({ path }) => ({ path: `/en${path}`, updated: undefined })),
    ...english.map(({ id, data }) => ({ path: `/en/posts/${id}`, updated: data.updatedDate ?? data.pubDate })),
    ...pages,
    ...posts.map(({ id, data }) => ({ path: `/posts/${id}`, updated: data.updatedDate ?? data.pubDate })),
  ];

  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(({ path, updated }) => `  <url>
    <loc>${escapeXml(new URL(sitePath(path), SITE_CONFIG.domain).href)}</loc>${updated ? `\n    <lastmod>${updated.toISOString().slice(0, 10)}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>`);
};
