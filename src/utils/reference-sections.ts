import { unified } from 'unified';
import remarkParse from 'remark-parse';
import type { RootContent } from 'mdast';

const parser = unified().use(remarkParse);

function plainText(node: RootContent): string {
  if ('children' in node) return node.children.map(plainText).join('');
  return 'value' in node ? node.value : '';
}

// 从资料索引的二级标题和列表提取章节预览，跳转锚点由文章渲染器提供。
export function referenceSections(body: string, headings: { depth: number; slug: string; text: string }[]) {
  const sections = headings.filter(h => h.depth === 2).map(h => ({ ...h, items: [] as string[] }));
  let current = -1;
  for (const node of parser.parse(body).children) {
    if (node.type === 'heading' && node.depth === 2) current++;
    if (node.type !== 'list' || !sections[current]) continue;
    for (const item of node.children) {
      const text = plainText(item).trim();
      if (text) sections[current].items.push(text);
    }
  }
  return sections.filter(section => section.items.length);
}
