export const articleNotesStorageKey = 'finaleai-article-notes';
export const articleNoteLimit = 12_000;

export interface ArticleNote {
  text: string;
  updatedAt: number;
}

export function getArticleNotes(): Map<string, ArticleNote> {
  const raw = localStorage.getItem(articleNotesStorageKey);
  const notes = new Map<string, ArticleNote>();
  if (raw === null) return notes;

  let stored: unknown;
  try {
    stored = JSON.parse(raw);
  } catch {
    return notes;
  }

  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return notes;
  for (const [postId, entry] of Object.entries(stored)) {
    if (!entry || typeof entry !== 'object') continue;
    const { text, updatedAt } = entry;
    if (typeof text === 'string' && text.length > 0 && text.length <= articleNoteLimit
      && typeof updatedAt === 'number' && Number.isFinite(updatedAt) && updatedAt > 0) {
      notes.set(postId, { text, updatedAt });
    }
  }
  return notes;
}

export function storeArticleNotes(notes: Map<string, ArticleNote>) {
  localStorage.setItem(articleNotesStorageKey, JSON.stringify(Object.fromEntries(notes)));
}
