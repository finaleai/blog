import type { APIRoute } from 'astro';
import { formatDateShort, getPublishedPosts, stripMarkdown } from '../utils/posts';
import { MOMENTS } from '../data/moments';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const postEntries = posts.map((post) => ({
    type: 'post',
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags,
    date: formatDateShort(post.data.pubDate),
    url: `/posts/${post.id}`,
    content: stripMarkdown(post.body),
  }));

  const momentEntries = MOMENTS.map((m) => ({
    type: 'moment',
    title: m.mood,
    description: m.content,
    category: '碎碎念',
    tags: m.location ? [m.mood, m.location] : [m.mood],
    date: m.date.slice(0, 10).replace(/-/g, '.'),
    url: `/moments#${m.id}`,
    content: m.content,
  }));

  return new Response(JSON.stringify([...postEntries, ...momentEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
