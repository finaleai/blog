export const bookmarkKey = 'finaleai-bookmarks';
export const progressKey = 'finaleai-reading-progress';
export const bookmarksChanged = 'journal:bookmarks-changed';

export interface ReadingProgress {
  percent: number;
  scrollY: number;
  updatedAt: number;
}

function readStorage(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

export function getBookmarks(): string[] {
  const stored = readStorage(bookmarkKey);
  return Array.isArray(stored)
    ? [...new Set(stored.filter((value): value is string => typeof value === 'string'))]
    : [];
}

export function toggleBookmark(postId: string): boolean | null {
  const bookmarks = getBookmarks();
  const shouldSave = !bookmarks.includes(postId);
  const nextBookmarks = shouldSave ? [postId, ...bookmarks] : bookmarks.filter((id) => id !== postId);

  try {
    localStorage.setItem(bookmarkKey, JSON.stringify(nextBookmarks));
  } catch {
    return null;
  }

  window.dispatchEvent(new Event(bookmarksChanged));
  return shouldSave;
}

export function getReadingProgress(): Map<string, ReadingProgress> {
  const stored = readStorage(progressKey);
  const result = new Map<string, ReadingProgress>();
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return result;

  for (const [id, value] of Object.entries(stored)) {
    if (!value || typeof value !== 'object') continue;
    const { percent, scrollY, updatedAt } = value;
    if (
      typeof percent === 'number' && Number.isFinite(percent) && percent > 0 && percent <= 100 &&
      typeof scrollY === 'number' && Number.isFinite(scrollY) && scrollY >= 0 &&
      typeof updatedAt === 'number' && Number.isFinite(updatedAt) && updatedAt > 0
    ) {
      result.set(id, { percent, scrollY, updatedAt });
    }
  }

  return result;
}

export function saveReadingProgress(postId: string, entry: ReadingProgress) {
  const progress = getReadingProgress();
  if ((progress.get(postId)?.percent ?? 0) >= entry.percent) return;
  progress.set(postId, entry);

  try {
    localStorage.setItem(progressKey, JSON.stringify(Object.fromEntries(progress)));
  } catch {
    // The article remains readable when browser storage is unavailable.
  }
}
