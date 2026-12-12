// Опційне завдання: опишіть типи й допишіть тіла функцій. Умови — у README.md.
// Експортуйте SortOrder і NewsQuery. Імена функцій не змінюйте.

import type { EcoNews, NewsTag } from './news';

export function parseNewsQuery(input: unknown): NewsQuery {
  throw new Error('Not implemented');
}

export function formatNewsQuery(query: NewsQuery): string {
  throw new Error('Not implemented');
}

export function findNewsForQuery(
  items: EcoNews[],
  query: NewsQuery,
): EcoNews | undefined {
  throw new Error('Not implemented');
}
