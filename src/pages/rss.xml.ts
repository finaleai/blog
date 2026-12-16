import { sitePath } from '../utils/site-path';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../site.config';
import { getPublishedPosts } from '../utils/posts';
import { escapeXml, xmlResponse } from '../utils/xml';

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()).slice(0, 30);
  const feedUrl = escapeXml(new URL(sitePath('/rss.xml'), SITE_CONFIG.domain).href);
  const items = posts.map(({ id, data }) => {
    const link = escapeXml(new URL(sitePath(`/posts/${id}`), SITE_CONFIG.domain).href);
    return `    <item>
      <title>${escapeXml(data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${data.pubDate.toUTCString()}</pubDate>
      <description>${escapeXml(data.description)}</description>
      <category>${escapeXml(data.category)}</category>
    </item>`;
  });

  return xmlResponse(`<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.title)}</title>
    <link>${escapeXml(new URL(sitePath('/'), SITE_CONFIG.domain).href)}</link>
    <description>${escapeXml(SITE_CONFIG.subtitle)}</description>
    <language>${escapeXml(SITE_CONFIG.language)}</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>`, 'application/rss+xml');
};
