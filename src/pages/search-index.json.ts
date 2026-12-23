import { locale } from '../utils/locale';
import type { APIRoute } from 'astro';
import { formatDateShort, getPublishedPosts, stripMarkdown } from '../utils/posts';
import type { SearchEntry } from '../utils/site-search';
import { projectsFor } from '../data/projects';

export const GET: APIRoute = async ({ url }) => {
  const { en, t, page } = locale(url.pathname);
  const { repositories, experiments } = projectsFor(en);
  const posts = await getPublishedPosts(en);

  const postEntries = posts.map<SearchEntry>((post) => ({
    type: post.data.section,
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags,
    date: formatDateShort(post.data.pubDate),
    url: page(`/posts/${post.id}`),
    content: stripMarkdown(post.body),
  }));

  const projectEntries = [...experiments, ...repositories].map<SearchEntry>((item) => ({
    type: 'project',
    title: item.title,
    description: item.description,
    category: 'category' in item ? t('GitHub 项目', 'GitHub projects') : t('光学演示', 'Optics demos'),
    tags: ['category' in item ? item.category : t('光子芯片', 'Photonic chips'), item.id],
    date: '',
    url: page('/projects#' + item.id),
  }));

  return new Response(JSON.stringify([...postEntries, ...projectEntries]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
