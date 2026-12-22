import { sitePath } from '../utils/site-path';
import type { APIRoute } from 'astro';
import { formatDateShort, getPublishedPosts, stripMarkdown } from '../utils/posts';
import type { SearchEntry } from '../utils/site-search';
import { repositories, experiments } from '../data/projects';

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

  const projectEntries = [...experiments, ...repositories].map<SearchEntry>((item) => ({
    type: 'project',
    title: item.title,
    description: item.description,
    category: 'category' in item ? 'GitHub 项目' : '光学演示',
    tags: ['category' in item ? item.category : '光子芯片', item.id],
    date: '',
    url: sitePath('/projects#' + item.id),
  }));

  return new Response(JSON.stringify([...postEntries, ...projectEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
