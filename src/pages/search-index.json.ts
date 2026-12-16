import { sitePath } from '../utils/site-path';
import type { APIRoute } from 'astro';
import { formatDateShort, getPublishedPosts, stripMarkdown } from '../utils/posts';
import type { SearchEntry } from '../utils/site-search';
import { MOMENTS } from '../data/moments';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const postEntries = posts.map<SearchEntry>((post) => ({
    type: post.data.section,
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags,
    date: formatDateShort(post.data.pubDate),
    url: sitePath(`/posts/${post.id}`),
    content: stripMarkdown(post.body),
  }));

  const momentEntries = MOMENTS.map<SearchEntry>((m) => ({
    type: 'moment',
    title: m.mood,
    description: m.content,
    category: m.kind === 'travel' ? '旅行手记' : '随记',
    tags: m.location ? [m.location] : [],
    date: m.date.slice(0, 10).replace(/-/g, '.'),
    url: sitePath(`/moments#${m.id}`),
  }));

  return new Response(JSON.stringify([...postEntries, ...momentEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
