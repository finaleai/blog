import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'> | CollectionEntry<'english'>;

/**
 * 获取所有已发布的文章，置顶优先，其次按发布时间倒序
 */
export async function getPublishedPosts(en = false): Promise<PostEntry[]> {
  const allPosts = await getCollection('posts', ({ data }) => !data.draft);
  if (en) {
    const originals = new Set(allPosts.map(post => post.id));
    const translations = await getCollection('english', ({ id, data }) => originals.has(id) && !data.draft);
    return sortPosts(translations);
  }
  return sortPosts(allPosts);
}

function sortPosts(posts: PostEntry[]) {
  return posts.sort((a, b) => {
    if (a.data.pinned !== b.data.pinned) {
      return a.data.pinned ? -1 : 1;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

/**
 * 格式化中文日期：2026 年 11 月 27 日（使用 UTC 避免跨时区日期偏移）
 */
export function formatDateCN(date: Date): string {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return `${y} 年 ${m} 月 ${d} 日`;
}

/**
 * 格式化简短日期：2026.11.27（使用 UTC 避免跨时区日期偏移）
 */
export function formatDateShort(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

/**
 * 统计中文字数与英文词数，并估算阅读时间（按约 320 字/分钟）
 */
export function estimateReadingTime(markdownBody: string = ''): {
  words: number;
  minutes: number;
} {
  const plain = stripMarkdown(markdownBody);
  const cjkMatches = plain.match(/[\u4e00-\u9fa5]/g) || [];
  const latinMatches = plain
    .replace(/[\u4e00-\u9fa5]/g, ' ')
    .match(/[a-zA-Z0-9]+/g) || [];
  const words = cjkMatches.length + latinMatches.length;
  const minutes = Math.max(1, Math.ceil(words / 320));
  return { words, minutes };
}

/**
 * 去除 Markdown 标记，用于字数统计和站内搜索索引
 */
export function stripMarkdown(md: string = ''): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/[>*_~#-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
