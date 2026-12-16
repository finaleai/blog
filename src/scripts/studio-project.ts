import { draftToMarkdown, importMarkdown, type JournalDraft } from '../utils/drafts';

const endpoint = '/__journal/studio/posts';
const errors: Record<string, string> = {
  exists: '项目中已有同名文章。请先打开它再修改，或输入另一个文件名。',
  changed: '这篇文章在磁盘上已更新。请用「打开文章」载入最新版本，当前稿仍保留在浏览器。',
  missing: '这个文件已经移动或删除。请刷新文件列表。',
  'too-large': 'Markdown 文件超过 960 KB。',
  'invalid-article': '文件的文章信息无效，请检查标题、日期和其他字段。',
  'invalid-path': '此文件名无法保存到项目。',
  'local-only': '项目文件操作需要从本机地址打开开发预览。',
  io: '无法写入项目文件。请检查文件权限或磁盘状态。',
};

async function request<T>(path = endpoint, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { cache: 'no-store', ...init });
  const data = await response.json();
  if (!response.ok) throw new Error(errors[data.error] ?? '项目文件操作失败，请重试。');
  return data as T;
}

export function attachProjectFiles(root: HTMLElement, actions: {
  onOpen: (draft: JournalDraft) => void;
  onStatus: (message: string) => void;
  onError: (message: string) => void;
}) {
  const panel = root.querySelector<HTMLElement>('[data-project-panel]');
  const files = panel?.querySelector<HTMLSelectElement>('[data-project-files]');
  const open = panel?.querySelector<HTMLButtonElement>('[data-project-open]');
  const save = panel?.querySelector<HTMLButtonElement>('[data-project-save]');
  const refresh = panel?.querySelector<HTMLButtonElement>('[data-project-refresh]');
  const target = panel?.querySelector<HTMLElement>('[data-project-target]');
  if (!panel || !files || !open || !save || !refresh || !target) return;

  let available = false;
  let busy = false;
  const disabled = () => {
    refresh.disabled = busy;
    files.disabled = busy || !available;
    open.disabled = busy || !available || !files.value;
    save.disabled = busy || !available;
  };

  const report = (cause: unknown, fallback: string) => actions.onError(cause instanceof Error ? cause.message : fallback);

  async function refreshFiles(selected = files!.value) {
    busy = true;
    disabled();
    try {
      const data = await request<{ files: string[] }>();
      files!.replaceChildren(new Option(data.files.length ? '选择 Markdown 文件' : '项目里还没有文章', ''),
        ...data.files.map((path) => new Option(path, path)));
      if (data.files.includes(selected)) files!.value = selected;
      available = true;
    } catch {
      actions.onError('无法读取项目文章列表。浏览器草稿和下载功能仍可使用。');
    } finally {
      busy = false;
      disabled();
    }
  }

  function targetFor(draft: JournalDraft) {
    const sameFile = draft.project?.slug === draft.slug;
    const path = (sameFile ? draft.project?.path : undefined) ?? `${draft.slug}.md`;
    return { path, revision: sameFile ? draft.project?.revision ?? null : null };
  }

  panel.hidden = false;
  void refreshFiles();
  files.addEventListener('change', disabled);
  refresh.addEventListener('click', () => { actions.onError(''); void refreshFiles(); });
  open.addEventListener('click', async () => {
    if (busy || !files.value) return;
    busy = true;
    disabled();
    actions.onError('');
    const path = files.value;
    try {
      const { content, revision } = await request<{ content: string; revision: string }>(endpoint + '?path=' + encodeURIComponent(path));
      const draft = importMarkdown(content, path.split('/').at(-1) ?? path);
      draft.project = { path, revision, slug: draft.slug };
      actions.onOpen(draft);
    } catch (cause) {
      report(cause, '无法打开项目文件。');
    } finally {
      busy = false;
      disabled();
    }
  });

  return {
    showTarget(draft: JournalDraft) {
      const file = targetFor(draft);
      if (file.revision && draft.project?.savedAt) target.textContent = `上次已写入 src/content/posts/${file.path}。再次保存会更新原文件。`;
      else if (file.revision) target.textContent = `保存会更新 src/content/posts/${file.path}。`;
      else if (draft.slug) target.textContent = `保存会创建 src/content/posts/${file.path}。`;
      else target.textContent = '打开项目文章进行编辑，或填写文件名后创建一篇。';
    },
    async saveDraft(draft: JournalDraft) {
      if (busy || !available) return;
      const target = targetFor(draft);
      busy = true;
      disabled();
      actions.onStatus('正在写入项目…');
      try {
        const content = draftToMarkdown(draft, target.revision !== null);
        const { revision } = await request<{ revision: string }>(endpoint, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...target, content }),
        });
        if (![...files.options].some((option) => option.value === target.path)) files.add(new Option(target.path, target.path));
        files.value = target.path;
        return { path: target.path, revision, slug: draft.slug, savedAt: Date.now(), header: importMarkdown(content, target.path).sourceHeader };
      } catch (cause) {
        report(cause, '无法保存项目文件。');
        actions.onStatus('');
      } finally {
        busy = false;
        disabled();
      }
    },
  };
}
