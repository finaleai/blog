import { JSON_SCHEMA, dump, load } from 'js-yaml';

export const draftPrefix = 'finaleai-author-draft:';
export const draftSessionKey = 'finaleai-author-active-draft';
export const bodyLimit = 180_000;
export const fileLimit = 960_000;

export interface DraftFields {
  title: string;
  description: string;
  slug: string;
  pubDate: string;
  updatedDate: string;
  section: 'blog' | 'notes';
  category: string;
  tags: string;
  cover: string;
  coverAlt: string;
  body: string;
  pinned: boolean;
  draft: boolean;
}

export interface JournalDraft extends DraftFields {
  id: string;
  updatedAt: number;
  sourceHeader?: string;
  project?: { path: string; revision: string; slug: string; savedAt?: number };
}

function localDate(date: Date): string {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
}

export function createDraft(fields: Partial<Omit<JournalDraft, 'id' | 'updatedAt'>> = {}): JournalDraft {
  return {
    title: '', description: '', slug: '', pubDate: localDate(new Date()), updatedDate: '', section: 'blog', category: '随笔',
    tags: '', cover: '', coverAlt: '', body: '', pinned: false, draft: true,
    ...fields,
    id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    updatedAt: Date.now(),
  };
}

export function readDraft(storage: Storage, id: string): JournalDraft | undefined {
  try {
    const value = JSON.parse(storage.getItem(draftPrefix + id) ?? 'null');
    if (!value || value.id !== id || !Number.isFinite(value.updatedAt)) return;
    for (const key of ['title', 'description', 'slug', 'pubDate', 'updatedDate', 'category', 'tags', 'cover', 'coverAlt', 'body']) {
      if (typeof value[key] !== 'string') return;
    }
    if (value.section === undefined) value.section = 'blog';
    if (value.section !== 'blog' && value.section !== 'notes') return;
    if (typeof value.pinned !== 'boolean' || typeof value.draft !== 'boolean' || value.body.length > bodyLimit) return;
    if (typeof value.sourceHeader !== 'string' || value.sourceHeader.length > fileLimit) delete value.sourceHeader;
    if (typeof value.project?.path !== 'string' || typeof value.project?.revision !== 'string' || typeof value.project?.slug !== 'string') {
      delete value.project;
    } else if (!Number.isFinite(value.project.savedAt)) {
      delete value.project.savedAt;
    }
    return value;
  } catch {
    return;
  }
}

export function listDrafts(storage: Storage): JournalDraft[] {
  const drafts: JournalDraft[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key?.startsWith(draftPrefix)) continue;
    const value = readDraft(storage, key.slice(draftPrefix.length));
    if (value) drafts.push(value);
  }
  return drafts.sort((a, b) => b.updatedAt - a.updatedAt);
}

export function slugFromTitle(title: string): string {
  return title.trim().normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-$/g, '');
}

function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function splitTags(text: string): string[] {
  return [...new Set(text.split(/[,，、\n]+/).map((item) => item.trim()).filter(Boolean))];
}

export function validateDraft(fields: DraftFields): { field: keyof DraftFields; message: string } | undefined {
  if (!fields.title.trim()) return { field: 'title', message: '请填写文章标题。' };
  if (!fields.description.trim()) return { field: 'description', message: '请填写文章摘要。' };
  if (!/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(fields.slug) || fields.slug.length > 80 || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(fields.slug)) {
    return { field: 'slug', message: '请使用由文字、数字和短横线组成的有效文件名。' };
  }
  if (!isDate(fields.pubDate)) return { field: 'pubDate', message: '请填写有效的发布日期。' };
  if (fields.updatedDate && (!isDate(fields.updatedDate) || fields.updatedDate < fields.pubDate)) {
    return { field: 'updatedDate', message: '更新日期应在发布日期当天或之后。' };
  }
  if (!fields.body.trim()) return { field: 'body', message: '请填写文章正文。' };
  return undefined;
}

const metadataKeys = ['title', 'section', 'description', 'pubDate', 'updatedDate', 'cover', 'coverAlt', 'category', 'tags', 'pinned', 'draft'] as const;

function parseMetadata(header: string): Record<string, unknown> {
  const data = load(header, { schema: JSON_SCHEMA });
  if (data == null) return {};
  if (typeof data !== 'object' || Array.isArray(data)) throw new Error('文章开头的 YAML 信息需要是字段列表。');
  return data as Record<string, unknown>;
}

function formMetadata(data: Record<string, unknown>) {
  if (data.section !== undefined && data.section !== 'blog' && data.section !== 'notes') {
    throw new Error('文章栏目 section 只支持 blog 或 notes。');
  }
  const section: DraftFields['section'] = data.section === 'notes' ? 'notes' : 'blog';
  const text = (key: string) => typeof data[key] === 'string' ? data[key] : '';
  return {
    title: text('title'), description: text('description'), pubDate: text('pubDate').slice(0, 10),
    updatedDate: text('updatedDate').slice(0, 10), cover: text('cover'), coverAlt: text('coverAlt'),
    section, category: text('category') || (section === 'notes' ? '使用方法' : '随笔'),
    tags: Array.isArray(data.tags) ? data.tags.filter((tag): tag is string => typeof tag === 'string').join('，') : '',
    pinned: data.pinned === true, draft: data.draft === true,
  };
}

export function draftToMarkdown(fields: DraftFields & { sourceHeader?: string }, keepCustomSlug = true): string {
  const values = {
    title: fields.title.trim(), description: fields.description.trim(), pubDate: fields.pubDate,
    updatedDate: fields.updatedDate, cover: fields.cover.trim(), coverAlt: fields.coverAlt.trim(),
    section: fields.section, category: fields.category.trim() || (fields.section === 'notes' ? '使用方法' : '随笔'), tags: fields.tags.trim(), pinned: fields.pinned, draft: fields.draft,
  };
  const original = fields.sourceHeader === undefined ? undefined : parseMetadata(fields.sourceHeader);
  const oldValues = original && formMetadata(original);
  const changed = metadataKeys.filter((name) => !oldValues || oldValues[name] !== values[name]);
  const dropSlug = !keepCustomSlug && original && Object.hasOwn(original, 'slug');
  let header = fields.sourceHeader;
  if (header === undefined || changed.length || dropSlug) {
    const metadata = { ...original };
    if (dropSlug) delete metadata.slug;
    for (const name of changed) {
      if (['updatedDate', 'cover', 'coverAlt'].includes(name) && !values[name]) delete metadata[name];
      else metadata[name] = name === 'tags' ? splitTags(values.tags) : values[name];
    }
    header = dump(metadata, { lineWidth: -1 }).trimEnd();
  }
  return `---\n${header}\n---\n\n${fields.body.replace(/\r\n?/g, '\n').replace(/\n*$/, '')}\n`;
}

export function importMarkdown(source: string, filename: string): JournalDraft {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const match = /^---[ \t]*\n(?:([\s\S]*?)\n)?---[ \t]*(?:\n|$)/.exec(normalized);
  if (!match && /^---[ \t]*\n[\w-]+:/.test(normalized)) throw new Error('文章开头的 YAML 信息缺少结束线。');
  const sourceHeader = match ? match[1] ?? '' : undefined;
  const metadata = formMetadata(sourceHeader === undefined ? {} : parseMetadata(sourceHeader));
  const name = filename.replace(/\.(?:md|markdown)$/i, '');
  const body = match ? normalized.slice(match[0].length).replace(/^\n/, '') : normalized;
  if (body.length > bodyLimit) throw new Error('正文超出了工作台可以编辑的长度。');

  return createDraft({
    ...metadata,
    sourceHeader,
    title: metadata.title || name,
    slug: slugFromTitle(name),
    pubDate: metadata.pubDate || localDate(new Date()),
    body,
    draft: match ? metadata.draft : true,
  });
}
