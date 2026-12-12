import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createNews,
  describeViewport,
  filterByTag,
  findByTitle,
  formatNewsLine,
  totalLikes,
  type EcoNews,
} from '../src/news';

const sorting: EcoNews = {
  title: 'Sorting waste at home',
  author: 'Olena',
  tags: ['education', 'events'],
  likes: 12,
  locale: 'ua',
  source: 'City council',
};

const cleanup: EcoNews = {
  title: 'City cleanup',
  author: 'Taras',
  tags: ['news'],
  likes: 0,
  locale: 'en',
};

const draft: EcoNews = {
  title: 'Draft',
  author: 'Iryna',
  tags: [],
  likes: 1,
  locale: 'ua',
};

const duplicate: EcoNews = {
  title: 'City cleanup',
  author: 'Olena',
  tags: ['events'],
  likes: 4,
  locale: 'ua',
  source: 'School',
};

describe('createNews', () => {
  it('підставляє мову ua і не вигадує джерело', () => {
    const news = createNews({
      title: 'City cleanup',
      author: 'Taras',
      tags: ['news'],
      likes: 0,
    });

    assert.deepEqual(news, {
      title: 'City cleanup',
      author: 'Taras',
      tags: ['news'],
      likes: 0,
      locale: 'ua',
    });
    assert.equal(news.source, undefined);
  });

  it('зберігає передані мову, джерело, нуль лайків і порядок тегів', () => {
    const news = createNews({
      title: 'Sorting waste at home',
      author: 'Olena',
      tags: ['education', 'events'],
      likes: 0,
      locale: 'en',
      source: 'City council',
    });

    assert.deepEqual(news, {
      title: 'Sorting waste at home',
      author: 'Olena',
      tags: ['education', 'events'],
      likes: 0,
      locale: 'en',
      source: 'City council',
    });
  });
});

describe('filterByTag', () => {
  const items = [sorting, cleanup, draft, duplicate];

  it('залишає збіги в початковому порядку', () => {
    assert.deepEqual(filterByTag(items, 'events'), [sorting, duplicate]);
    assert.deepEqual(filterByTag(items, 'news'), [cleanup]);
  });

  it('повертає порожній масив, якщо тегу немає', () => {
    assert.deepEqual(filterByTag(items, 'ads'), []);
  });

  it('повертає новий масив і не змінює вхідний', () => {
    const before = items.map((item) => ({ ...item, tags: [...item.tags] }));
    const filtered = filterByTag(items, 'education');

    assert.notEqual(filtered, items);
    assert.deepEqual(items, before);
  });
});

describe('findByTitle', () => {
  const items = [sorting, cleanup, duplicate];

  it('повертає перший точний збіг', () => {
    assert.deepEqual(findByTitle(items, 'City cleanup'), cleanup);
  });

  it('не приймає частину назви і повертає undefined, якщо новини немає', () => {
    assert.equal(findByTitle(items, 'cleanup'), undefined);
    assert.equal(findByTitle(items, 'City'), undefined);
    assert.equal(findByTitle([], 'City cleanup'), undefined);
  });
});

describe('formatNewsLine', () => {
  it('збирає рядок звіту з тегами і джерелом', () => {
    assert.equal(
      formatNewsLine(sorting),
      'Sorting waste at home | Olena | education, events | 12 | City council | ua',
    );
  });

  it('показує 0 лайків і no source, коли джерела немає', () => {
    assert.equal(
      formatNewsLine(cleanup),
      'City cleanup | Taras | news | 0 | no source | en',
    );
  });

  it('пише no tags, коли список тегів порожній', () => {
    assert.equal(formatNewsLine(draft), 'Draft | Iryna | no tags | 1 | no source | ua');
  });
});

describe('totalLikes', () => {
  it('додає лайки, включно з нулем', () => {
    assert.equal(totalLikes([sorting, cleanup, draft]), 13);
  });

  it('для порожнього списку повертає 0', () => {
    assert.equal(totalLikes([]), 0);
  });
});

describe('describeViewport', () => {
  it('форматує пару ширина x висота', () => {
    assert.equal(describeViewport([1280, 720]), '1280x720');
  });

  it('не підміняє нульову ширину', () => {
    assert.equal(describeViewport([0, 800]), '0x800');
  });
});
