// Домашнє завдання: опишіть типи й допишіть тіла функцій. Умови — у README.md.
// Експортуйте NewsTag, Locale і EcoNews. Імена функцій не змінюйте.

export function createNews(news: EcoNews): EcoNews {
  throw new Error('Not implemented');
}

export function filterByTag(items: EcoNews[], tag: NewsTag): EcoNews[] {
  throw new Error('Not implemented');
}

export function findByTitle(items: EcoNews[], title: string): EcoNews | undefined {
  throw new Error('Not implemented');
}

export function formatNewsLine(item: EcoNews): string {
  throw new Error('Not implemented');
}

export function totalLikes(items: EcoNews[]): number {
  throw new Error('Not implemented');
}

export function describeViewport(viewport: [number, number]): string {
  throw new Error('Not implemented');
}
