import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, filterRepositories, repositories, sortRepositories } from '../assets/catalog.mjs';
import { catalogLimit, repositoryKey } from '../scripts/catalog-update.mjs';

test('catalog entries are unique, complete and within the size limit', () => {
  assert.ok(repositories.length > 0 && repositories.length <= catalogLimit);
  assert.equal(new Set(repositories.map((item) => item.id)).size, repositories.length);
  assert.equal(new Set(repositories.map(repositoryKey)).size, repositories.length);

  for (const item of repositories) {
    assert.ok(categories.includes(item.category), `${item.id} has unknown category ${item.category}`);
    assert.ok(item.name.trim() && item.description.trim() && item.pickReason.trim(), `${item.id} needs text fields`);
    assert.ok(item.tags.length > 0, `${item.id} needs tags`);
    assert.ok(Number.isInteger(item.stars) && item.stars >= 0, `${item.id} needs a star count`);
    assert.match(item.starsCheckedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(item.repositoryUrl, `https://github.com/${item.owner}/${item.repository}`);
  }
});

test('category buttons in index.html match the catalog categories', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const buttons = [...html.matchAll(/data-category="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(buttons, ['all', ...categories]);
});

const fixture = [
  { id: 'moli', name: 'Moli', owner: 'lexmount', category: '瀏覽器與網頁', description: '輕量 headless browser', pickReason: '自動化', tags: ['瀏覽器'], stars: 20 },
  { id: 'chroma', name: 'Chroma', owner: 'chroma-core', category: '資料庫與資料設計', description: '向量資料庫', pickReason: '檢索', tags: ['RAG'], stars: 300 },
  { id: 'archify', name: 'Archify', owner: 'tt-a1i', category: '圖表與視覺化', description: '互動式圖解', pickReason: '架構圖', tags: ['圖表'], stars: 5 },
];

test('search matches name, owner, description, pick reason and tags case-insensitively', () => {
  assert.deepEqual(filterRepositories(fixture, { query: 'HEADLESS' }).map((item) => item.id), ['moli']);
  assert.deepEqual(filterRepositories(fixture, { query: 'chroma-core' }).map((item) => item.id), ['chroma']);
  assert.deepEqual(filterRepositories(fixture, { query: '架構圖' }).map((item) => item.id), ['archify']);
  assert.deepEqual(filterRepositories(fixture, { query: 'rag' }).map((item) => item.id), ['chroma']);
  assert.deepEqual(filterRepositories(fixture, { query: '不存在' }), []);
});

test('category filter combines with search and keeps all entries for "all"', () => {
  assert.deepEqual(filterRepositories(fixture, { category: '資料庫與資料設計' }).map((item) => item.id), ['chroma']);
  assert.deepEqual(filterRepositories(fixture, { category: '資料庫與資料設計', query: 'headless' }), []);
  assert.equal(filterRepositories(fixture, { category: 'all' }).length, fixture.length);
});

test('sorting returns a new list ordered by stars or name', () => {
  const descending = sortRepositories(fixture);
  assert.notStrictEqual(descending, fixture);
  assert.deepEqual(descending.map((item) => item.id), ['chroma', 'moli', 'archify']);
  assert.deepEqual(sortRepositories(fixture, 'stars-asc').map((item) => item.id), ['archify', 'moli', 'chroma']);
  assert.deepEqual(sortRepositories(fixture, 'name-asc').map((item) => item.id), ['archify', 'chroma', 'moli']);
  assert.deepEqual(fixture.map((item) => item.id), ['moli', 'chroma', 'archify']);
});
