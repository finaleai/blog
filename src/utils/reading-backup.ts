import { articleNoteLimit, articleNotesStorageKey, type ArticleNote } from './article-notes';
import { bookmarkKey, progressKey, type ReadingProgress } from './reading';

const backupFormat = 'finaleai-reading-backup';
export const readingDataChanged = 'journal:reading-data-changed';
export const backupFileLimit = 10_000_000;

interface ReadingBackupData {
  bookmarks: string[];
  progress: Record<string, ReadingProgress>;
  mediaFavorites: string[];
  notes: Record<string, ArticleNote>;
}

interface ReadingBackupFile {
  format: typeof backupFormat;
  version: 1;
  exportedAt: string;
  data: ReadingBackupData;
}

const storageKeys = {
  bookmarks: bookmarkKey,
  progress: progressKey,
  mediaFavorites: 'finaleai-saved-media',
  notes: articleNotesStorageKey,
} satisfies Record<keyof ReadingBackupData, string>;

const fields = Object.keys(storageKeys) as (keyof ReadingBackupData)[];
type StorageSnapshot = Record<keyof ReadingBackupData, string | null>;

type BackupErrorCode = 'invalid-file' | 'unsupported-version' | 'local-data' | 'storage' | 'storage-full' | 'rollback';

export class ReadingBackupError extends Error {
  constructor(readonly code: BackupErrorCode) {
    super(code);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isProgress(value: unknown): value is ReadingProgress {
  if (!isRecord(value)) return false;
  const { percent, scrollY, updatedAt } = value;
  return isNumber(percent) && percent > 0 && percent <= 100
    && isNumber(scrollY) && scrollY >= 0
    && isNumber(updatedAt) && updatedAt > 0;
}

function isNote(value: unknown): value is ArticleNote {
  if (!isRecord(value)) return false;
  const { text, updatedAt } = value;
  return typeof text === 'string' && text.length > 0 && text.length <= articleNoteLimit
    && isNumber(updatedAt) && updatedAt > 0;
}

function isIdList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === 'string' && id.length > 0);
}

function isEntryMap<T>(value: unknown, isEntry: (entry: unknown) => entry is T): value is Record<string, T> {
  return isRecord(value) && Object.entries(value).every(([id, entry]) => id.length > 0 && isEntry(entry));
}

function isReadingData(value: unknown): value is ReadingBackupData {
  return isRecord(value) && isIdList(value.bookmarks) && isIdList(value.mediaFavorites)
    && isEntryMap(value.progress, isProgress) && isEntryMap(value.notes, isNote);
}

export function parseReadingBackup(text: string): ReadingBackupFile {
  let file: unknown;
  try {
    file = JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch {
    throw new ReadingBackupError('invalid-file');
  }

  if (!isRecord(file) || file.format !== backupFormat) throw new ReadingBackupError('invalid-file');
  if (file.version !== 1) throw new ReadingBackupError('unsupported-version');
  if (typeof file.exportedAt !== 'string' || !Number.isFinite(Date.parse(file.exportedAt)) || !isReadingData(file.data)) {
    throw new ReadingBackupError('invalid-file');
  }

  return { format: backupFormat, version: 1, exportedAt: file.exportedAt, data: file.data };
}

function readSnapshot(storage: Storage): StorageSnapshot {
  try {
    return Object.fromEntries(fields.map((field) => [field, storage.getItem(storageKeys[field])])) as StorageSnapshot;
  } catch {
    throw new ReadingBackupError('storage');
  }
}

function decodeSnapshot(snapshot: StorageSnapshot): ReadingBackupData {
  try {
    const data: unknown = {
      bookmarks: JSON.parse(snapshot.bookmarks ?? '[]'),
      progress: JSON.parse(snapshot.progress ?? '{}'),
      mediaFavorites: JSON.parse(snapshot.mediaFavorites ?? '[]'),
      notes: JSON.parse(snapshot.notes ?? '{}'),
    };
    if (isReadingData(data)) return data;
  } catch {
    // Keep the original stored text when it cannot be safely decoded.
  }
  throw new ReadingBackupError('local-data');
}

export function createReadingBackup(storage: Storage): ReadingBackupFile {
  return {
    format: backupFormat,
    version: 1,
    exportedAt: new Date().toISOString(),
    data: decodeSnapshot(readSnapshot(storage)),
  };
}

function mergeEntries<T>(
  current: Record<string, T>,
  incoming: Record<string, T>,
  preferIncoming: (current: T, incoming: T) => boolean,
): Record<string, T> {
  const merged = new Map(Object.entries(current));
  for (const [id, entry] of Object.entries(incoming)) {
    const existing = merged.get(id);
    if (!existing || preferIncoming(existing, entry)) merged.set(id, entry);
  }
  return Object.fromEntries(merged);
}

function mergeReadingData(current: ReadingBackupData, incoming: ReadingBackupData): ReadingBackupData {
  return {
    bookmarks: [...new Set([...current.bookmarks, ...incoming.bookmarks])],
    progress: mergeEntries(current.progress, incoming.progress, (first, second) => (
      second.percent > first.percent || (second.percent === first.percent && second.updatedAt > first.updatedAt)
    )),
    mediaFavorites: [...new Set([...current.mediaFavorites, ...incoming.mediaFavorites])],
    notes: mergeEntries(current.notes, incoming.notes, (first, second) => second.updatedAt > first.updatedAt),
  };
}

export function restoreReadingBackup(storage: Storage, file: ReadingBackupFile): boolean {
  const snapshot = readSnapshot(storage);
  const current = decodeSnapshot(snapshot);
  const merged = mergeReadingData(current, file.data);
  const changes = fields.flatMap((field) => {
    const value = JSON.stringify(merged[field]);
    return value === JSON.stringify(current[field]) ? [] : [{ field, value }];
  });

  const written: (keyof ReadingBackupData)[] = [];
  try {
    for (const { field, value } of changes) {
      storage.setItem(storageKeys[field], value);
      written.push(field);
    }
  } catch (cause) {
    let rollbackFailed = false;
    for (const field of written.reverse()) {
      try {
        const before = snapshot[field];
        if (before === null) storage.removeItem(storageKeys[field]);
        else storage.setItem(storageKeys[field], before);
      } catch {
        rollbackFailed = true;
      }
    }
    if (rollbackFailed) throw new ReadingBackupError('rollback');
    const full = cause instanceof DOMException && ['QuotaExceededError', 'NS_ERROR_DOM_QUOTA_REACHED'].includes(cause.name);
    throw new ReadingBackupError(full ? 'storage-full' : 'storage');
  }

  return changes.length > 0;
}
