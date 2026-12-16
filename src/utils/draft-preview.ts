import { sitePath } from './site-path';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkRehype);
type PreviewNode = ReturnType<typeof markdown.runSync>['children'][number];

const previewTags = new Set([
  'a', 'blockquote', 'br', 'code', 'del', 'em', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr',
  'img', 'input', 'li', 'ol', 'p', 'pre', 'section', 'strong', 'sup', 'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul',
]);

function previewUrl(value: unknown): URL | undefined {
  if (typeof value !== 'string' || !value.trim()) return;
  try {
    return new URL(sitePath(value), location.origin);
  } catch {
    return;
  }
}

function previewElement(node: PreviewNode): Node | undefined {
  if (node.type === 'text') return document.createTextNode(node.value);
  if (node.type !== 'element' || !previewTags.has(node.tagName)) return;

  const element = document.createElement(node.tagName);
  const properties = node.properties;
  if (element instanceof HTMLImageElement) {
    const url = previewUrl(properties.src);
    const alt = typeof properties.alt === 'string' ? properties.alt : '';
    if (!url || url.origin !== location.origin || !url.pathname.startsWith(sitePath('/images/'))) {
      const label = document.createElement('span');
      label.className = 'draft-image-placeholder';
      label.textContent = alt ? `图片 · ${alt}` : '图片 · 预览仅加载本地 /images/ 配图';
      return label;
    }
    element.src = url.href;
    element.alt = alt;
    element.loading = 'lazy';
  }
  if (element instanceof HTMLAnchorElement) {
    const url = previewUrl(properties.href);
    if (url && ['http:', 'https:', 'mailto:'].includes(url.protocol)) {
      element.href = url.href;
      element.target = '_blank';
      element.rel = 'noopener noreferrer';
    }
  }
  if (element instanceof HTMLInputElement) {
    if (properties.type !== 'checkbox') return;
    element.type = 'checkbox';
    element.checked = properties.checked === true;
    element.disabled = true;
  }
  if (element instanceof HTMLOListElement && typeof properties.start === 'number') element.start = properties.start;

  for (const child of node.children) {
    const content = previewElement(child);
    if (content) element.append(content);
  }
  return element;
}

export function renderDraftPreview(input: string): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const preview = markdown.runSync(markdown.parse(input));
  for (const child of preview.children) {
    const content = previewElement(child);
    if (content) fragment.append(content);
  }
  return fragment;
}
