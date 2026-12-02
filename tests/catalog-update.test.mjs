import test from 'node:test';
import assert from 'node:assert/strict';
import { addAndTrim, createRepositoryId, selectCandidate, serializeRepositoryData } from '../scripts/catalog-update.mjs';

const entry = (id, stars, owner = 'o', repository = id) => ({ id, owner, repository, stars });

test('selectCandidate picks the most-starred repository not already in the catalog', () => {
  const catalog = [entry('hot', 1, 'Acme', 'Hot-Skill')];
  const candidates = [entry('x', 50, 'other', 'warm'), entry('y', 900, 'acme', 'hot-skill'), entry('z', 100, 'other', 'cool')];
  assert.equal(selectCandidate(candidates, catalog).repository, 'cool');
});

test('selectCandidate returns undefined when every candidate is a duplicate', () => {
  assert.equal(selectCandidate([entry('a', 5)], [entry('a', 1)]), undefined);
});

test('createRepositoryId slugifies and avoids existing ids', () => {
  assert.equal(createRepositoryId('My_Skill.JS', []), 'my-skill-js');
  assert.equal(createRepositoryId('moli', [{ id: 'moli' }, { id: 'moli-2' }]), 'moli-3');
});

test('addAndTrim keeps the catalog under the limit by removing the lowest-starred entry', () => {
  const catalog = [entry('a', 30), entry('b', 10), entry('c', 20)];
  const result = addAndTrim(catalog, entry('new', 15), 3);
  assert.deepEqual(result.catalog.map((item) => item.id), ['a', 'c', 'new']);
  assert.deepEqual(result.removed.map((item) => item.id), ['b']);
  assert.equal(catalog.length, 3);
});

test('addAndTrim never removes the entry it just added, even if it is the coldest', () => {
  const result = addAndTrim([entry('a', 30), entry('b', 10)], entry('new', 1), 2);
  assert.deepEqual(result.catalog.map((item) => item.id), ['a', 'new']);
});

test('addAndTrim leaves catalogs under the limit untouched apart from the addition', () => {
  const result = addAndTrim([entry('a', 1)], entry('new', 2), 100);
  assert.deepEqual(result.catalog.map((item) => item.id), ['a', 'new']);
  assert.deepEqual(result.removed, []);
});

test('serialized data module round-trips', async () => {
  const data = [{ id: 'a', description: '含 "引號" 與 `反引號`', stars: 1 }];
  const url = `data:text/javascript,${encodeURIComponent(serializeRepositoryData(data))}`;
  assert.deepEqual((await import(url)).repositoryData, data);
});
