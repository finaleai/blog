import { translate } from '../utils/locale';
import { articleNoteLimit, articleNotesStorageKey, getArticleNotes, storeArticleNotes } from '../utils/article-notes';
const t = translate(document.documentElement.lang === 'en');

const saveDelay = 800;
const storageError = t('浏览器暂时无法保存。离开页面前请复制笔记。', 'Unable to save. Copy your notes before leaving this page.');

function noteText(value?: string) {
  return value?.replace(/\r\n?/g, '\n') ?? '';
}

function initializeArticleNotes() {
  const panel = document.querySelector<HTMLElement>('[data-article-notes]');
  const postId = panel?.dataset.articleNotes;
  const details = panel?.querySelector<HTMLDetailsElement>('details');
  const form = panel?.querySelector<HTMLFormElement>('form');
  const input = form?.querySelector<HTMLTextAreaElement>('textarea');
  const saveButton = form?.querySelector<HTMLButtonElement>('[type="submit"]');
  const count = form?.querySelector<HTMLElement>('[data-notes-count]');
  const status = form?.querySelector<HTMLElement>('[data-notes-status]');
  const conflictActions = form?.querySelector<HTMLElement>('[data-notes-conflict]');
  const loadButton = form?.querySelector<HTMLButtonElement>('[data-notes-load]');
  const replaceButton = form?.querySelector<HTMLButtonElement>('[data-notes-replace]');
  if (!postId || !details || !form || !input || !saveButton || !count || !status
    || !conflictActions || !loadButton || !replaceButton) return;

  let savedText = '';
  let timer = 0;
  let composing = false;

  const updateCount = () => { count.textContent = `${input.value.length} / ${articleNoteLimit}`; };
  const isDirty = () => input.value !== savedText;
  const cancelPendingSave = () => {
    window.clearTimeout(timer);
    timer = 0;
  };

  const setConflict = (visible: boolean) => {
    conflictActions.hidden = !visible;
    saveButton.disabled = visible;
    if (visible) {
      cancelPendingSave();
      status.textContent = t('已保存的笔记有更新。请选择要保留的版本。', 'This note has changed. Choose which version to keep.');
    }
  };

  const applyStored = (text: string, message: string) => {
    savedText = text;
    if (input.value !== text) input.value = text;
    setConflict(false);
    updateCount();
    status.textContent = message;
  };

  const reconcile = (text: string) => {
    if (text === savedText) {
      setConflict(false);
      return true;
    }
    if (!isDirty() || input.value === text) {
      applyStored(text, text ? t('已载入保存的笔记。', 'Saved note loaded.') : t('已同步笔记的清空。', 'Note cleared in another tab.'));
      return true;
    }
    setConflict(true);
    return false;
  };

  const save = (replace = false) => {
    cancelPendingSave();
    if (input.value.length > articleNoteLimit) {
      status.textContent = t(`笔记最多可保存 ${articleNoteLimit} 个字符。`, `Notes are limited to ${articleNoteLimit} characters.`);
      return;
    }

    try {
      const notes = getArticleNotes();
      const currentText = noteText(notes.get(postId)?.text);
      if (!replace && !reconcile(currentText)) return;

      const draft = input.value;
      if (draft !== currentText) {
        if (draft) notes.set(postId, { text: draft, updatedAt: Date.now() });
        else notes.delete(postId);
        storeArticleNotes(notes);
      }

      const message = draft ? t('已保存到当前浏览器。', 'Saved in this browser.') : currentText ? t('已清空笔记。', 'Note cleared.') : '';
      applyStored(draft, message);
    } catch {
      status.textContent = storageError;
    }
  };

  const queueSave = () => {
    cancelPendingSave();
    if (composing || !conflictActions.hidden) return;
    if (!isDirty()) {
      if (status.textContent === t('等待自动保存…', 'Waiting to save…')) status.textContent = savedText ? t('已保存到当前浏览器。', 'Saved in this browser.') : '';
      return;
    }
    status.textContent = t('等待自动保存…', 'Waiting to save…');
    timer = window.setTimeout(() => save(), saveDelay);
  };

  const refresh = () => {
    try {
      const wasConflicted = !conflictActions.hidden;
      if (reconcile(noteText(getArticleNotes().get(postId)?.text)) && wasConflicted) queueSave();
    } catch {
      status.textContent = storageError;
    }
  };

  try {
    const text = noteText(getArticleNotes().get(postId)?.text);
    applyStored(text, text ? t('已保存到当前浏览器。', 'Saved in this browser.') : '');
  } catch {
    updateCount();
    status.textContent = storageError;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!composing && conflictActions.hidden) save();
  });
  input.addEventListener('input', () => {
    updateCount();
    if (!conflictActions.hidden && !isDirty()) refresh();
    queueSave();
  });
  input.addEventListener('compositionstart', () => {
    composing = true;
    cancelPendingSave();
  });
  input.addEventListener('compositionend', () => {
    composing = false;
    updateCount();
    queueSave();
  });
  input.addEventListener('keydown', (event) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 's') return;
    event.preventDefault();
    if (!composing && conflictActions.hidden) save();
  });
  loadButton.addEventListener('click', () => {
    try {
      const text = noteText(getArticleNotes().get(postId)?.text);
      applyStored(text, t('已载入保存的版本。', 'Saved version loaded.'));
      input.focus();
    } catch {
      status.textContent = storageError;
    }
  });
  replaceButton.addEventListener('click', () => {
    if (composing) return;
    save(true);
    if (conflictActions.hidden) input.focus();
  });

  const saveWhenLeaving = () => {
    if (isDirty() && conflictActions.hidden && !composing) save();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveWhenLeaving();
  });
  window.addEventListener('pagehide', saveWhenLeaving);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key === articleNotesStorageKey) refresh();
  });
  window.addEventListener('journal:reading-data-changed', refresh);

  const openLinkedNotes = () => {
    if (window.location.hash === '#article-notes') details.open = true;
  };
  const jumpLink = document.querySelector<HTMLAnchorElement>('[data-jump-to-notes]');
  jumpLink?.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    window.dispatchEvent(new Event('journal:jump-to-notes'));
    details.open = true;
  });
  if (jumpLink) jumpLink.hidden = false;
  window.addEventListener('hashchange', openLinkedNotes);
  openLinkedNotes();
  form.hidden = false;
}

initializeArticleNotes();
