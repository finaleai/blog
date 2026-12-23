import { locale } from '../utils/locale';
import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../site.config';
import { getPublishedPosts } from '../utils/posts';
import { escapeXml, xmlResponse } from '../utils/xml';

export const GET: APIRoute = async ({ url }) => {
  const { en, page, title, subtitle, language } = locale(url.pathname);
  const posts = (await getPublishedPosts(en)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()).slice(0, 30);
  const feedUrl = escapeXml(new URL(page('/rss.xml'), SITE_CONFIG.domain).href);
  const items = posts.map(({ id, data }) => {
    const link = escapeXml(new URL(page(`/posts/${id}`), SITE_CONFIG.domain).href);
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
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(new URL(page('/'), SITE_CONFIG.domain).href)}</link>
    <description>${escapeXml(subtitle)}</description>
    <language>${escapeXml(language)}</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>`, 'application/rss+xml');
};
