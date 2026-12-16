import { sitePath } from '../utils/site-path';
import { renderDraftPreview } from '../utils/draft-preview';
import { attachProjectFiles } from './studio-project';
import { attachMarkdownTools } from './markdown-tools';
import { attachStudioImages } from './studio-images';
import {
  createDraft, draftPrefix, draftSessionKey, draftToMarkdown, fileLimit, importMarkdown, listDrafts, readDraft,
  slugFromTitle, validateDraft, type DraftFields, type JournalDraft,
} from '../utils/drafts';

const studio = document.querySelector<HTMLElement>('[data-studio]');
if (studio) initializeStudio(studio);

function initializeStudio(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const form = get<HTMLFormElement>('#studio-form');
  const chooser = get<HTMLSelectElement>('#studio-draft-select');
  const fileInput = get<HTMLInputElement>('[data-import-draft]');
  const undo = get<HTMLButtonElement>('[data-undo-draft]');
  const status = get('#studio-status');
  const error = get('#studio-error');
  const previewTitle = get('[data-preview-title]');
  const previewMeta = get('[data-preview-meta]');
  const previewDescription = get('[data-preview-description]');
  const previewCover = get<HTMLImageElement>('[data-preview-cover]');
  const previewBody = get('[data-preview-body]');
  const count = get('[data-studio-count]');
  const field = (name: keyof DraftFields) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
  const textFields = ['title', 'description', 'slug', 'pubDate', 'updatedDate', 'category', 'tags', 'cover', 'coverAlt', 'body'] as const;
  const section = get<HTMLSelectElement>('#studio-section');
  function syncCategories() {
    field('category').setAttribute('list', 'studio-' + section.value + '-options');
  }
  const flags = ['pinned', 'draft'] as const;
  const drafts = new Map<string, JournalDraft>();
  const localOnly = new Set<string>();
  let storage: Storage | undefined;
  let current = createDraft();
  let expectedRevision: number | undefined;
  let dirty = false;
  let projectSaving = false;
  let autoSlug = true;
  let timer: number | undefined;
  let removed: JournalDraft | undefined;
  let previousBody: string | undefined;
  const formatNumber = new Intl.NumberFormat('zh-CN');
  const draftDate = new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });

  try { storage = localStorage; } catch { /* The editor can still export drafts. */ }

  function getFlag(name: typeof flags[number]) { return field(name) as HTMLInputElement; }

  function setStatus(message: string) {
    status.textContent = message;
  }

  function setError(message: string) {
    error.hidden = !message;
    error.textContent = message;
  }

  function refreshChoices() {
    const ordered = [...drafts.values()].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!drafts.has(current.id)) ordered.unshift(current);
    const names = ordered.map((draft) => draft.title.trim() || '未命名草稿');
    const repeated = new Map<string, number>();
    for (const name of names) repeated.set(name, (repeated.get(name) ?? 0) + 1);
    chooser.replaceChildren(...ordered.map((draft, index) => {
      const name = names[index];
      const date = new Date(draft.updatedAt);
      const detail = (repeated.get(name) ?? 0) > 1 && Number.isFinite(date.valueOf()) ? ` · ${draftDate.format(date)}` : '';
      return new Option(name + detail, draft.id);
    }));
    chooser.value = current.id;
  }

  function rememberActive() {
    try { sessionStorage.setItem(draftSessionKey, current.id); } catch { /* The selected draft remains active in memory. */ }
  }

  function render() {
    projectFiles?.showTarget(current);
    previewTitle.textContent = current.title.trim() || '未命名文章';
    previewMeta.textContent = [current.section === 'notes' ? '笔记' : '博客', current.category.trim(), current.pubDate, current.draft ? '草稿' : ''].filter(Boolean).join(' · ');
    previewDescription.textContent = current.description;
    previewDescription.hidden = !current.description.trim();
    const cover = getLocalCover(current.cover);
    if (cover) {
      if (previewCover.src !== cover.href) previewCover.src = cover.href;
      previewCover.alt = current.coverAlt;
      previewCover.hidden = false;
    } else {
      previewCover.removeAttribute('src');
      previewCover.hidden = true;
    }
    if (current.body !== previousBody) {
      try {
        if (current.body.trim()) previewBody.replaceChildren(renderDraftPreview(current.body));
        else previewBody.textContent = '正文会显示在这里。';
      } catch {
        previewBody.textContent = current.body;
      }
      previousBody = current.body;
    }
    count.textContent = `${formatNumber.format(current.body.length)} 个字符`;
  }

  function load(draft: JournalDraft, persisted: boolean) {
    current = { ...draft };
    expectedRevision = persisted ? draft.updatedAt : undefined;
    dirty = false;
    autoSlug = !current.slug;
    section.value = current.section;
    syncCategories();
    for (const name of textFields) {
      const input = field(name);
      input.value = current[name];
      input.removeAttribute('aria-invalid');
    }
    for (const name of flags) getFlag(name).checked = current[name];
    rememberActive();
    refreshChoices();
    render();
  }

  function save() {
    if (!dirty) return;
    const latest = storage && readDraft(storage, current.id);
    const conflict = latest?.updatedAt !== expectedRevision && expectedRevision !== undefined;
    if (conflict) {
      if (latest) drafts.set(latest.id, latest);
      else drafts.delete(current.id);
      current = createDraft(current);
      expectedRevision = undefined;
      rememberActive();
    }
    current.updatedAt = Math.max(Date.now(), (expectedRevision ?? 0) + 1);
    drafts.set(current.id, { ...current });
    dirty = false;
    try {
      if (!storage) throw new Error('Local storage unavailable');
      storage.setItem(draftPrefix + current.id, JSON.stringify(current));
      expectedRevision = current.updatedAt;
      localOnly.delete(current.id);
      setStatus(conflict ? '另一标签页已修改这篇草稿。当前内容已另存一份。' : '草稿已保存到浏览器。');
    } catch {
      localOnly.add(current.id);
      setStatus('浏览器暂时无法保存草稿。可以下载 Markdown 保留当前内容。');
    }
    refreshChoices();
  }

  function flush() {
    window.clearTimeout(timer);
    save();
    render();
  }

  function addDraft(draft: JournalDraft) {
    flush();
    setError('');
    load(draft, false);
    dirty = true;
    save();
    field('title').focus();
  }

  function refreshStorage() {
    if (!storage) return;
    try {
      const stored = listDrafts(storage);
      const storedIds = new Set(stored.map((draft) => draft.id));
      for (const id of drafts.keys()) {
        if (id !== current.id && !storedIds.has(id) && !localOnly.has(id)) drafts.delete(id);
      }
      for (const draft of stored) {
        if (draft.id !== current.id && !localOnly.has(draft.id)) drafts.set(draft.id, draft);
        else if (!dirty && !localOnly.has(draft.id) && draft.updatedAt !== expectedRevision) {
          drafts.set(draft.id, draft);
          load(draft, true);
          setStatus('已载入另一标签页保存的草稿。');
        }
      }
      refreshChoices();
    } catch { /* Ignore transient storage failures while editing. */ }
  }

  const projectFiles = import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
    ? attachProjectFiles(root, {
      onError: setError,
      onStatus: setStatus,
      onOpen(draft) {
        if (projectSaving) return;
        flush();
        const previous = [...drafts.values()].find((existing) => existing.project?.path === draft.project?.path
          && existing.project?.revision === draft.project?.revision && existing.slug === draft.slug);
        if (previous) {
          load(previous, Boolean(storage && readDraft(storage, previous.id)));
          setStatus('已打开该文件的浏览器草稿。');
          field('title').focus();
        } else {
          addDraft(draft);
          setStatus('已从项目打开文章。');
        }
      },
    })
    : undefined;

  if (storage) {
    try { for (const draft of listDrafts(storage)) drafts.set(draft.id, draft); }
    catch { storage = undefined; }
  }
  let remembered: string | null = null;
  try { remembered = sessionStorage.getItem(draftSessionKey); } catch { /* Fall back to most recent. */ }
  const first = (remembered ? drafts.get(remembered) : undefined) ?? drafts.values().next().value;
  load(first ?? current, Boolean(first));
  if (first) setStatus('草稿已保存到浏览器。');
  attachMarkdownTools(form, field('body') as HTMLTextAreaElement);
  if (projectFiles) attachStudioImages(root, () => current.id);
  root.hidden = false;

  form.addEventListener('input', (event) => {
    if (event.target === section) {
      current.section = section.value === 'notes' ? 'notes' : 'blog';
      const category = field('category');
      if (!category.value || category.value === '随笔' || category.value === '使用方法') {
        category.value = current.section === 'notes' ? '使用方法' : '随笔';
      }
      syncCategories();
    }
    if (event.target === field('slug')) autoSlug = !field('slug').value;
    if (autoSlug && event.target === field('title')) field('slug').value = slugFromTitle(field('title').value);
    for (const name of textFields) current[name] = field(name).value;
    for (const name of flags) current[name] = getFlag(name).checked;
    dirty = true;
    form.querySelector('[aria-invalid="true"]')?.removeAttribute('aria-invalid');
    setError('');
    window.clearTimeout(timer);
    timer = window.setTimeout(flush, 250);
  });

  chooser.addEventListener('change', () => {
    const id = chooser.value;
    flush();
    const target = drafts.get(id);
    if (target) load(target, Boolean(storage && readDraft(storage, id)));
    setError('');
  });

  get('[data-new-draft]').addEventListener('click', () => addDraft(createDraft()));
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    if (!/\.(?:md|markdown)$/i.test(file.name) || file.size > fileLimit) {
      setError('请选择大小不超过 960 KB 的 .md 或 .markdown 文件。');
      return;
    }
    try {
      addDraft(importMarkdown(await file.text(), file.name));
    } catch {
      setError('无法导入这篇文章。请检查 Markdown 文件和开头的 YAML 信息。');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (projectSaving) return;
    flush();
    const invalid = validateDraft(current);
    if (invalid) {
      const input = field(invalid.field);
      const section = input.closest('details');
      if (section) section.open = true;
      input.setAttribute('aria-invalid', 'true');
      setError(invalid.message);
      input.focus();
      return;
    }
    setError('');

    if (projectFiles && event.submitter?.hasAttribute('data-project-save')) {
      const changingDraft = [chooser, fileInput, undo, get<HTMLButtonElement>('[data-new-draft]'), get<HTMLButtonElement>('[data-remove-draft]')];
      projectSaving = true;
      for (const control of changingDraft) control.disabled = true;
      try {
        const saved = await projectFiles.saveDraft({ ...current });
        if (saved) {
          const { header, ...binding } = saved;
          current.project = binding;
          current.sourceHeader = header;
          dirty = true;
          save();
          render();
          setStatus(`已保存 ${binding.path} 到项目。`);
        }
      } finally {
        projectSaving = false;
        for (const control of changingDraft) control.disabled = false;
      }
      return;
    }

    let markdown: string;
    try { markdown = draftToMarkdown(current); }
    catch { setError('无法生成 Markdown。请检查导入文件的 YAML 信息。'); return; }
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = `${current.slug}.md`;
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    setStatus(`已下载 ${current.slug}.md。`);
  });

  get('[data-remove-draft]').addEventListener('click', () => {
    flush();
    try { storage?.removeItem(draftPrefix + current.id); }
    catch { setError('浏览器暂时无法删除草稿。'); return; }
    removed = current;
    drafts.delete(current.id);
    localOnly.delete(current.id);
    const next = [...drafts.values()].sort((a, b) => b.updatedAt - a.updatedAt)[0];
    load(next ?? createDraft(), Boolean(next && storage && readDraft(storage, next.id)));
    undo.hidden = false;
    setError('');
    setStatus('已删除草稿。离开工作台前可以撤销删除。');
    undo.focus();
  });

  undo.addEventListener('click', () => {
    if (!removed) return;
    const restored = removed;
    removed = undefined;
    undo.hidden = true;
    addDraft(restored);
  });

  window.addEventListener('pagehide', save);
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key.startsWith(draftPrefix)) refreshStorage();
  });
}

function getLocalCover(value: string): URL | undefined {
  try {
    const url = new URL(sitePath(value), location.origin);
    if (url.origin === location.origin && url.pathname.startsWith(sitePath('/images/'))) return url;
  } catch { /* Omit invalid preview URLs. */ }
  return undefined;
}
