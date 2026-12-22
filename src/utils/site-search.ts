export type SearchType = 'blog' | 'notes' | 'project';

export interface SearchEntry {
  type: SearchType;
  title: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  url: string;
  content?: string;
}

export function normalizeSearchText(value: string) {
  return value.normalize('NFKC').toLowerCase();
}

export function getSearchTerms(query: string) {
  return [...new Set(normalizeSearchText(query).match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])];
}

export function prepareSearchEntries(entries: SearchEntry[]) {
  return entries.map((entry) => {
    const fields: [string, number][] = [
      [entry.title, 18],
      [entry.tags.join(' '), 11],
      [entry.category, 9],
      [entry.description, 6],
      [entry.content ?? '', 3],
    ];

    return { entry, fields: fields.map(([value, weight]) => ({ text: normalizeSearchText(value), weight })) };
  });
}

type PreparedEntries = ReturnType<typeof prepareSearchEntries>;

export function findSearchEntries(index: PreparedEntries, terms: string[], type: SearchType | '') {
  const phrase = terms.join(' ');

  return index.flatMap(({ entry, fields }) => {
    if (type && entry.type !== type) return [];

    const termScores = terms.map((term) => {
      const fieldScores = fields.map(({ text, weight }) => text.includes(term) ? weight : 0);
      const strongestMatch = Math.max(0, ...fieldScores);
      const otherMatches = fieldScores.reduce((sum, score) => sum + score, 0) - strongestMatch;
      return strongestMatch + otherMatches * 0.15;
    });
    if (termScores.includes(0)) return [];

    const title = fields[0].text;
    const titleBonus = phrase && title.includes(phrase) ? (title === phrase ? 24 : 8) : 0;
    return [{ entry, score: termScores.reduce((sum, score) => sum + score, titleBonus) }];
  }).sort((a, b) => b.score - a.score || b.entry.date.localeCompare(a.entry.date))
    .map(({ entry }) => entry);
}

export function getSearchSnippet(entry: SearchEntry, terms: string[]) {
  const descriptionMatches = terms.some((term) => normalizeSearchText(entry.description).includes(term));
  const content = entry.content ?? '';
  const contentMatches = terms.some((term) => normalizeSearchText(content).includes(term));
  const source = !descriptionMatches && contentMatches ? content : entry.description;
  const normalized = normalizeForDisplay(source);
  const positions = terms.map((term) => normalized.indexOf(term)).filter((position) => position >= 0);
  const start = positions.length ? Math.max(0, Math.min(...positions) - 22) : 0;
  const end = start + 96;

  return `${start > 0 ? '…' : ''}${source.slice(start, end).trim()}${end < source.length ? '…' : ''}`;
}

export function normalizeForDisplay(value: string) {
  const normalized = normalizeSearchText(value);
  return normalized.length === value.length ? normalized : value;
}
