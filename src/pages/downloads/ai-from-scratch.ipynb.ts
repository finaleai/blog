import { locale } from '../../utils/locale';
import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../../utils/posts';

// Share a single source of truth with the article. No examples are executed during builds.
export const GET: APIRoute = async ({ url }) => {
  const { en, t } = locale(url.pathname);
  const post = (await getPublishedPosts(en)).find(entry => entry.id === 'ai-from-scratch');
  if (!post?.body) return new Response(null, { status: 404 });

  const cells: object[] = [
    { cell_type: 'markdown', metadata: {}, source: '# ' + post.data.title + '\n\n' + t('第 16 至 37 章的 Python 实验。每章可以单独运行，输出可与正文对照。', 'Python labs for chapters 16–37. Run each lab independently and compare the results with the text.') },
  ];
  for (const part of post.body.split(/^## (?=\d{2}\s)/m).slice(1)) {
    const chapter = part.split('\n', 1)[0];
    for (const match of part.matchAll(/^```python\n([\s\S]*?)\n```$/gm)) {
      cells.push({ cell_type: 'markdown', metadata: {}, source: '## ' + chapter });
      cells.push({ cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: match[1] });
    }
  }
  const notebook = {
    nbformat: 4, nbformat_minor: 4,
    metadata: { kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' } },
    cells,
  };
  return new Response(JSON.stringify(notebook, null, 2), {
    headers: { 'Content-Type': 'application/x-ipynb+json' },
  });
};
