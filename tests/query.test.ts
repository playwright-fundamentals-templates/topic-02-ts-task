import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { EcoNews } from '../src/news';
import { findNewsForQuery, formatNewsQuery, parseNewsQuery } from '../src/query';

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

const workshop: EcoNews = {
  title: 'Repair workshop',
  author: 'Iryna',
  tags: ['education'],
  likes: 3,
  locale: 'ua',
};

const defaults = {
  tag: 'all',
  page: 1,
  title: '',
  sort: 'desc',
} as const;

describe('parseNewsQuery', () => {
  it('для значення, яке не є обʼєктом, повертає фільтр за замовчуванням', () => {
    for (const input of [null, undefined, 1, 'news', false, []]) {
      assert.deepEqual(parseNewsQuery(input), defaults);
    }
  });

  it('для порожнього обʼєкта теж повертає значення за замовчуванням', () => {
    assert.deepEqual(parseNewsQuery({}), defaults);
  });

  it('читає коректні поля і залишає нульову сторінку', () => {
    assert.deepEqual(
      parseNewsQuery({
        tag: 'education',
        page: 0,
        title: '',
        sort: 'asc',
      }),
      { tag: 'education', page: 0, title: '', sort: 'asc' },
    );
  });

  it('відкидає сторінку, яка не є цілим невідʼємним числом', () => {
    const invalidPages = [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, '2'];

    for (const page of invalidPages) {
      assert.equal(parseNewsQuery({ page }).page, 1);
    }
  });

  it('відкидає невідомий тег, регістр сортування і назву не-рядок', () => {
    assert.deepEqual(
      parseNewsQuery({ tag: 'Education', page: -3, title: 5, sort: 'ASC' }),
      defaults,
    );
  });

  it('зберігає назву з пробілами і не чіпає зайві поля', () => {
    assert.deepEqual(parseNewsQuery({ title: '  waste  ', extra: true, page: 2 }), {
      tag: 'all',
      page: 2,
      title: '  waste  ',
      sort: 'desc',
    });
  });

  it('кожен виклик повертає новий обʼєкт', () => {
    const first = parseNewsQuery(null);
    const second = parseNewsQuery(null);
    first.page = 5;

    assert.equal(second.page, 1);
  });
});

describe('formatNewsQuery', () => {
  it('показує нульову сторінку і порожню назву', () => {
    assert.equal(
      formatNewsQuery({ tag: 'education', page: 0, title: '', sort: 'asc' }),
      'tag=education; page=0; title=(empty); sort=asc',
    );
  });

  it('підставляє назву як є', () => {
    assert.equal(
      formatNewsQuery({
        tag: 'all',
        page: 1,
        title: 'Sorting waste',
        sort: 'desc',
      }),
      'tag=all; page=1; title=Sorting waste; sort=desc',
    );
  });
});

describe('findNewsForQuery', () => {
  const items = [cleanup, sorting, workshop];

  it('без назви повертає першу новину обраного тегу', () => {
    const found = findNewsForQuery(items, {
      tag: 'education',
      page: 1,
      title: '',
      sort: 'desc',
    });

    assert.deepEqual(found, sorting);
  });

  it('шукає точну назву серед усіх новин, коли тег all', () => {
    const found = findNewsForQuery(items, {
      tag: 'all',
      page: 4,
      title: 'Repair workshop',
      sort: 'asc',
    });

    assert.deepEqual(found, workshop);
  });

  it('повертає undefined, якщо тег і назва не сходяться', () => {
    const found = findNewsForQuery(items, {
      tag: 'news',
      page: 0,
      title: 'Sorting waste at home',
      sort: 'desc',
    });

    assert.equal(found, undefined);
  });

  it('порожня назва не є пошуком за назвою', () => {
    const found = findNewsForQuery(items, {
      tag: 'all',
      page: 99,
      title: '',
      sort: 'asc',
    });

    assert.deepEqual(found, cleanup);
  });

  it('для порожнього списку повертає undefined', () => {
    assert.equal(
      findNewsForQuery([], { tag: 'all', page: 0, title: '', sort: 'desc' }),
      undefined,
    );
  });
});
