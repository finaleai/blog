import { getPublishedPosts } from './posts';

export async function postPaths(en: boolean) {
  const all = await getPublishedPosts(en);
  return (['blog', 'notes'] as const).flatMap(section => {
    const posts = all.filter(post => post.data.section === section);
    return posts.map((post, index) => {
      const prevPost = posts[index + 1] ?? null;
      const nextPost = posts[index - 1] ?? null;
      const excludedIds = new Set([post.id, prevPost?.id, nextPost?.id]);
      const relatedPosts = posts
        .filter((candidate) => !excludedIds.has(candidate.id))
        .map((candidate) => {
          const matchingTags = candidate.data.tags.filter((tag) => post.data.tags.includes(tag)).length;
          const sameCategory = candidate.data.category === post.data.category;
          return { candidate, score: matchingTags * 2 + Number(sameCategory) };
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score || b.candidate.data.pubDate.valueOf() - a.candidate.data.pubDate.valueOf())
        .slice(0, 3)
        .map(({ candidate }) => candidate);

      return { params: { slug: post.id }, props: { post, prevPost, nextPost, relatedPosts } };
    });
  });
}
